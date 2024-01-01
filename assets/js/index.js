"use strict";

import {
  DRUM_BEATS,
  IMAGES_FOLDER_PATH,
  SOUNDS_FOLDER_PATH,
} from "./constants.js";

function makeSound(soundFileName) {
  new Audio(`${SOUNDS_FOLDER_PATH}/${soundFileName}`).play();
}

function animateButton(beatKey) {
  const activeButton = document.querySelector(`.${beatKey}`);
  activeButton.classList.add("pressed");
  setTimeout(function () {
    activeButton.classList.remove("pressed");
  }, 100);
}

function playDrum(event) {
  const beatKey = event.type === "click" ? this.textContent : event.key;
  const drumBeat = DRUM_BEATS.find((beat) => beat.key === beatKey);

  if (drumBeat) {
    makeSound(drumBeat.soundFileName);
    animateButton(drumBeat.key);
  }
}

const buttonElements = document.querySelectorAll(".drum");

for (let i = 0; i < buttonElements.length; i++) {
  const element = buttonElements[i];
  element.textContent = DRUM_BEATS[i].key;
  element.style.backgroundImage = `url(${IMAGES_FOLDER_PATH}/${DRUM_BEATS[i].imageFileName})`;
  element.addEventListener("click", playDrum);
}

document.addEventListener("keydown", playDrum);
