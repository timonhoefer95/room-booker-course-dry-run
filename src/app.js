// User interface for Room Booker. This file only reads and changes the page.
// Business rules belong in booking.js.

import { ROOMS } from "./rooms.js";

const dayHeading = document.querySelector("#day-heading");
const roomList = document.querySelector("#room-list");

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
  card.append(
    createElement("h3", "room-name", room.name),
    createElement("p", "room-seats", `${room.seats} seats`),
    createElement("p", "empty", "No bookings yet"),
  );
  return card;
}

function render() {
  dayHeading.textContent = formatToday();
  roomList.replaceChildren(...ROOMS.map(renderRoomCard));
}

render();
