let sun = document.querySelector('.sun')
let moon = document.querySelector('.moon')
let body = document.body
let title = document.querySelector('.title')

sun.addEventListener('click', () => {
    body.classList.add('light-mode');
    body.classList.remove('dark-mode');
    title.style.color = "black";
});

moon.addEventListener('click', () => {
    body.classList.add('dark-mode');
    body.classList.remove('light-mode');
    title.style.color = "white";
});

const togglebtn = document.querySelector('.toggle-btn');
const hiddenbtn = document.querySelector('.hidden-btn');
const hiddenitem = document.querySelectorAll('.hidden-item');


togglebtn.addEventListener('click', ()=>{
    hiddenbtn.style.display = hiddenbtn.style.display==="block" ? "none" : "block";
});

hiddenitem.forEach(item=>{
    item.addEventListener('click', ()=>{
        togglebtn.textContent=item.textContent + " ▼";
        hiddenbtn.style.display = "none";
    });
});

const input = document.querySelector(".input-left input");
const addBtn = document.querySelector(".right-btn");
const taskBox = document.querySelector(".box");
const searchInput = document.querySelector(".search-left input");

const btnAll = document.querySelector(".all");
const btnActive = document.querySelector(".ready");
const btnCompleted = document.querySelector(".complate");

const counterTotal = document.querySelector(".left-point");
const counterActive = document.querySelector(".center-point");
const counterCompleted = document.querySelector(".right-point");
let taskListContainer = document.querySelector(".task-list");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


