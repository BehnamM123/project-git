"use strict";
const mainEl = document.querySelector('main')
const darkBtn = document.querySelector('.darkBtn')
const cards = document.querySelectorAll('.carde')
const cardetEl = document.querySelector('.cardet')
const cardets = document.querySelectorAll('.text-carde')
darkBtn.addEventListener('click' , ()=>{
    mainEl.classList.toggle('darkside')
    darkBtn.classList.toggle('lightside')
    cards.forEach(item=>{
        item.classList.toggle('shadowlight')
    })
    cardetEl.classList.toggle('shadowlight')
    cardets.forEach(x=>{
        x.classList.toggle('shadowlight')
    })
})