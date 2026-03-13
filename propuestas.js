// ===== ELEMENTOS =====

const track = document.getElementById("track");
const panels = document.querySelectorAll(".panel");

const prev = document.getElementById("prev");
const next = document.getElementById("next");

const dots = document.querySelectorAll(".dot");

let index = 0;


// ===== FUNCION MOVER SLIDER =====

function moveSlider(i){

if(i < 0) i = 0;
if(i > panels.length - 1) i = panels.length - 1;

index = i;

track.style.transform = `translateX(-${index * 100}vw)`;

// actualizar dots

dots.forEach(d => d.classList.remove("on"));
dots[index].classList.add("on");

}


// ===== BOTONES =====

next.addEventListener("click", () => {

moveSlider(index + 1);

});

prev.addEventListener("click", () => {

moveSlider(index - 1);

});


// ===== DOTS =====

dots.forEach((dot,i)=>{

dot.addEventListener("click",()=>{

moveSlider(i);

});

});


// ===== SCROLL HORIZONTAL CON RUEDA =====

let scrollLock = false;

window.addEventListener("wheel", e => {

if(scrollLock) return;

if(e.deltaY > 0){

moveSlider(index + 1);

}else{

moveSlider(index - 1);

}

scrollLock = true;

setTimeout(()=>{
scrollLock = false;
},700);

});


// ===== CURSOR PERSONALIZADO =====

const cur = document.getElementById("cur");
const curR = document.getElementById("curR");

window.addEventListener("mousemove", e => {

cur.style.left = e.clientX + "px";
cur.style.top = e.clientY + "px";

curR.style.left = e.clientX + "px";
curR.style.top = e.clientY + "px";

});


// ===== HOVER INTERACTIVO =====

const interactive = document.querySelectorAll("a,button,.card");

interactive.forEach(el=>{

el.addEventListener("mouseenter",()=>{

document.body.classList.add("ch");

});

el.addEventListener("mouseleave",()=>{

document.body.classList.remove("ch");

});

});


// ===== NAVEGACION CON TECLADO =====

window.addEventListener("keydown", e=>{

if(e.key === "ArrowRight"){

moveSlider(index + 1);

}

if(e.key === "ArrowLeft"){

moveSlider(index - 1);

}

});


// ===== ANIMACION SUAVE AL CARGAR =====

window.addEventListener("load",()=>{

setTimeout(()=>{

document.body.style.opacity = "1";

},200);

});
