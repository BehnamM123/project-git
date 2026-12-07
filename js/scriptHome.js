const slider = document.querySelector(".content4>:nth-child(5)>div");
const cards = document.querySelectorAll(".content4>:nth-child(5)>div>div");
const btnnext = document.querySelector("#next");
const btnprev = document.querySelector("#prev");
const themebtn = document.querySelector("#theme");
const body = document.querySelector("body");
const p1 = document.querySelector(".content1>p");
const p2 = document.querySelector(".content1>div>:nth-child(2)");
const p3 = document.querySelector(".content3 > :first-child");
const p4 = document.querySelector(".content4 > :nth-child(1)");
const p5 = document.querySelector(".content4 > :nth-child(2)");
const p6 = document.querySelectorAll(".content4 > :nth-child(5) > div > div");
const hammenu=document.querySelector("#hammenu")
const hammenudivel =document.querySelector("#hammenudiv")

let i = 0;

btnnext.addEventListener("click", () => {
  if (i < cards.length - 3) {
    i++;
    slider.style.transform = `translateX(-${i * 425}px)`;
  }
});

btnprev.addEventListener("click", () => {
  if (i > 0) {
    i--;
    slider.style.transform = `translateX(-${i * 425}px)`;
  }
});
let cont = false;
themebtn.addEventListener("click", () => {
  if (cont == false) {
    cont = true;
    body.classList.add("darkbody");
    p1.classList.add("darkfonts");
    p2.classList.add("darkfonts");
    p3.classList.add("darkfonts");
    p4.classList.add("darkfonts");
    p5.classList.add("darkfonts");
    for (const i of p6) {
      i.classList.add("darkdiv");
    }
  } else {
    cont = false;
    body.classList.remove("darkbody");
    p1.classList.remove("darkfonts");
    p2.classList.remove("darkfonts");
    p3.classList.remove("darkfonts");
    p4.classList.remove("darkfonts");
    p5.classList.remove("darkfonts");
    for (const i of p6) {
      i.classList.remove("darkdiv");
    }
  }
});

let bbtn = document.querySelector("#bbtn");

bbtn.addEventListener("click", () => {
    window.scrollTo(0, 0);
});


hammenu.addEventListener("click",()=>{
hammenudivel.classList.toggle("show")
})