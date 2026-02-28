let slider = document.querySelector(".images");
let slide = document.querySelectorAll(".slide");
let prev = document.getElementById("btn-2");
let next = document.getElementById("btn-3");

let currentindex  = 0;

function slidefun(){
  slider.style.transform = `translateX(-${currentindex * 100}%)`;
}

next.addEventListener("click", () =>{
    currentindex = (currentindex + 1)% slide.length;
    slidefun();
})

prev.addEventListener("click", () =>{
    currentindex = (currentindex -1 + slide.length) % slide.length;
    slidefun();
})
setInterval(() =>{
    currentindex = (currentindex + 1) % slide.length;
    slidefun()
},3000)

const hamburger = document.querySelector(".hamburger");
const logs = document.querySelector(".logs");

hamburger.addEventListener("click", () => {
    logs.classList.toggle("active");
});