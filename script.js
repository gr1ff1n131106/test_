"use strict";

const title = document.querySelector(".title");
const btnContainer = document.querySelector(".buttons");
const yesBtn = document.querySelector(".btn-yes");
const noBtn = document.querySelector(".btn-no");
const img = document.querySelector(".img");

const MAX_IMAGES = 5;
let play = true;
let noCount = 0;
let noButtonSize = 1;

const messages = [
  "No",
  "Are you sure?",
  "Pookie please 🥺",
  "Don't do this to me",
  "You're breaking my heart 💔",
  "I'm gonna cry... 😭",
];

const tontonGifs = [
  "https://media3.giphy.com/media/gdspgdOIV1HxhnxQOH/giphy.webp",
  "https://media1.giphy.com/media/3i4g2nMtIXT9Y0sUUz/giphy.webp",
  "https://media0.giphy.com/media/8XwtXLnEKbaBwm25Bt/giphy.webp",
  "https://media4.giphy.com/media/PAVwUFBg0jG6CQHfKV/giphy.webp",
  "https://media3.giphy.com/media/scGLs3atZgUCevRxn1/giphy.webp",
];

// Event listener for the 'Yes' button
yesBtn.addEventListener("click", () => {
  play = false;
  title.innerHTML = "Yay! I Love You!! 💖";
  btnContainer.classList.add("hidden");
  changeImage("yes");
});

// Event listener for the 'No' button
noBtn.addEventListener("mouseover", () => {
  if (play) {
    noCount++;
    resizeYesButton();
    updateNoButtonText();
    if (noCount === MAX_IMAGES) {
      play = false;
    }
    const imageIndex = Math.min(noCount, MAX_IMAGES);
    changeImage(imageIndex);
  }
});

function resizeYesButton() {
  const computedStyle = window.getComputedStyle(yesBtn);
  const fontSize = parseFloat(computedStyle.getPropertyValue("font-size"));
  yesBtn.style.fontSize = `${fontSize * 1.4}px`;
}

function updateNoButtonText() {
  noBtn.innerHTML = generateMessage(noCount);
}

function generateMessage(count) {
  const messageIndex = Math.min(count, messages.length - 1);
  return messages[messageIndex];
}

function changeImage(image) {
  if (image === "yes") {
    img.src = "https://media3.giphy.com/media/gdspgdOIV1HxhnxQOH/giphy.webp";
  } else {
    // Ensure image index is within bounds
    let idx = typeof image === "number" ? Math.min(image, tontonGifs.length - 1) : 0;
    img.src = tontonGifs[idx];
  }
}