// User interface for Room Booker. This file only reads and changes the page.
// Business rules belong in booking.js.

import { ROOMS } from "./rooms.js";
import { sortBookings, validateBooking } from "./booking.js";
import { loadBookings, saveBookings } from "./storage.js";

const dayHeading = document.querySelector("#day-heading");
const roomList = document.querySelector("#room-list");
const bookingForm = document.querySelector("#booking-form");
const roomSelect = document.querySelector("#room");
const bookingError = document.querySelector("#booking-error");
const bookingSuccess = document.querySelector("#booking-success");
let bookings = loadBookings();

function createElement(tagName, className, text = "") {
  const element = document.createElement(tagName);
  element.className = className;
  element.textContent = text;
  return element;
}

function formatToday() {
  return new Intl.DateTimeFormat("en-GB", { dateStyle: "full" }).format(new Date());
}

function renderRoomCard(room) {
  const card = createElement("li", "room-card");
  card.append(createElement("h3", "room-name", room.name));
  card.append(createElement("p", "room-seats", `${room.seats} seats`));

  const roomBookings = sortBookings(bookings.filter((booking) => booking.roomId === room.id));
  if (roomBookings.length === 0) {
    card.append(createElement("p", "empty", "No bookings yet"));
    return card;
  }

  const bookingList = createElement("ul", "booking-list");
  for (const booking of roomBookings) {
    const item = createElement("li", "booking-item");
    item.append(
      createElement("p", "booking-time-title", `${booking.start}–${booking.end} ${booking.title}`),
      createElement("p", "booking-name", `Booked by ${booking.name}`),
    );
    bookingList.append(item);
  }
  card.append(bookingList);
  return card;
}

function populateRoomOptions() {
  for (const room of ROOMS) {
    const option = createElement("option", "", room.name);
    option.value = room.id;
    roomSelect.append(option);
  }
}

function render() {
  dayHeading.textContent = formatToday();
  roomList.replaceChildren(...ROOMS.map(renderRoomCard));
}

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  bookingError.textContent = "";
  bookingSuccess.textContent = "";

  const formData = new FormData(bookingForm);
  const booking = {
    roomId: formData.get("room"),
    start: formData.get("start"),
    end: formData.get("end"),
    title: formData.get("title"),
    name: formData.get("name"),
  };
  const validationMessage = validateBooking(booking);
  if (validationMessage) {
    bookingError.textContent = validationMessage;
    return;
  }

  const selectedRoom = ROOMS.find((room) => room.id === booking.roomId);
  const savedBooking = {
    ...booking,
    title: booking.title.trim(),
    name: booking.name.trim(),
  };
  const updatedBookings = [...bookings, savedBooking];
  saveBookings(updatedBookings);
  bookings = updatedBookings;
  render();
  bookingForm.elements.title.value = "";
  bookingForm.elements.name.value = "";
  bookingForm.elements.start.value = "";
  bookingForm.elements.end.value = "";
  bookingSuccess.textContent =
    `Booked: ${savedBooking.title}, ${selectedRoom.name}, ${savedBooking.start}–${savedBooking.end}.`;
});

populateRoomOptions();
render();
