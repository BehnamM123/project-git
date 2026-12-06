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
const scrollBtn = document.querySelector('.scroll-btn')
 window.addEventListener('scroll' , ()=>{
    if(window.scrollY>window.innerHeight){
        scrollBtn.classList.add('scroll-btn-show')
    }
 })
scrollBtn.addEventListener('click' , ()=>{
    window.scrollTo({
        top:0
    })
})