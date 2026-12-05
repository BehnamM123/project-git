"use strict"
const welcomeBox = document.querySelector(".welcomeBox");
const closeWelcome = document.querySelector(".closeWelcome");
const welcomeBtn = document.querySelector(".welcomeBtn");
closeWelcome.onclick = () => {
  welcomeBox.style.display = "none";
};
welcomeBox.onclick = (event) => {
  if (event.target === welcomeBox) {
    welcomeBox.style.display = "none";
  }
};

welcomeBtn.onclick = () => {
    welcomeBox.style.display = "none";
};
///
const progressBar = document.querySelector(".progress-bar");
window.onscroll = () => {
  const scrollTop = window.scrollY;
  const pageHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = (scrollTop / pageHeight) * 100;
  progressBar.style.width = progress + "%";
};
const footerMenuBtn = document.querySelector("#footerMenuBtn");
const footerNav = document.querySelector("#footerNav");
footerMenuBtn.onclick = () => {
  footerNav.classList.toggle("active");
};



