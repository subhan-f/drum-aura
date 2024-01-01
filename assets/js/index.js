function playSound(event) {
  const soundFolder = "./assets/sounds";
  const drum = event.type === "click" ? this.textContent : event.key;
  switch (drum) {
    case "w":
      new Audio(`${soundFolder}/tom-1.mp3`).play();
      break;
    case "a":
      new Audio(`${soundFolder}/tom-2.mp3`).play();
      break;
    case "s":
      new Audio(`${soundFolder}/tom-3.mp3`).play();
      break;
    case "d":
      new Audio(`${soundFolder}/tom-4.mp3`).play();
      break;
    case "j":
      new Audio(`${soundFolder}/snare.mp3`).play();
      break;
    case "k":
      new Audio(`${soundFolder}/kick-bass.mp3`).play();
      break;
    case "l":
      new Audio(`${soundFolder}/crash.mp3`).play();
      break;
  }
}

document.addEventListener("keydown", playSound);

const buttonElements = document.querySelectorAll(".drum");
for (let i = 0; i < buttonElements.length; i++) {
  const element = buttonElements[i];
  element.addEventListener("click", playSound);
}
