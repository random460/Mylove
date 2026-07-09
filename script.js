/* ==========================================
   PROJECT AURORA ULTIMATE
   THE BOOK OF US
   SCRIPT.JS
========================================== */

"use strict";

/* ==========================================
   ELEMENTS
========================================== */

const pages = document.querySelectorAll(".page");

const openBook = document.getElementById("openBook");

const bgMusic = document.getElementById("bgMusic");

const overlay = document.getElementById("overlay");

/* ==========================================
   PAGE ENGINE
========================================== */

let currentPage = 0;

let isAnimating = false;

/* ==========================================
   SHOW PAGE
========================================== */

function showPage(index){

if(index < 0 || index >= pages.length) return;

pages.forEach(page=>{

page.classList.remove("active");

page.classList.remove("page-flip");

});

pages[index].classList.add("active");

pages[index].classList.add("page-flip");

currentPage = index;

playCurrentPage();

}

/* ==========================================
   NEXT PAGE
========================================== */

function nextPage(){

if(isAnimating) return;

if(currentPage >= pages.length-1) return;

isAnimating = true;

setTimeout(()=>{

showPage(currentPage+1);

isAnimating = false;

},5200);

}

/* ==========================================
   PREVIOUS PAGE
========================================== */

function previousPage(){

if(isAnimating) return;

if(currentPage <= 0) return;

isAnimating = true;

setTimeout(()=>{

showPage(currentPage-1);

isAnimating = false;

},5200);

}

/* ==========================================
   BLACK SCREEN
========================================== */

const blackScreen = document.createElement("div");

blackScreen.className = "black-screen";

document.body.appendChild(blackScreen);

/* ==========================================
   OPEN BOOK
========================================== */

if(openBook){

openBook.addEventListener("click",()=>{

if(bgMusic){

bgMusic.volume = 0.35;
bgMusic.currentTime = 0;
bgMusic.play().catch(()=>{});

}

blackScreen.classList.add("show");

setTimeout(()=>{

blackScreen.classList.remove("show");

showPage(1);

},5000);

});

}
/* ==========================================
   MUSIC
========================================== */

function startMusic(){

if(!bgMusic) return;

bgMusic.volume = 0.35;

bgMusic.play().catch(()=>{});

document.removeEventListener("click",startMusic);

};

/* ==========================================
   INITIAL PAGE
========================================== */

showPage(0);
/* ==========================================
   TYPEWRITER ENGINE
========================================== */

const typewriters = document.querySelectorAll(".typewriter");

function prepareTypewriters(){

typewriters.forEach(el=>{

el.dataset.text = el.innerHTML;

el.innerHTML = "";

});

}

prepareTypewriters();

async function typeWriter(element,speed=90){

const text = element.dataset.text || "";

element.innerHTML = "";

const parser = document.createElement("div");

parser.innerHTML = text;

const content = parser.innerText;

for(let i=0;i<content.length;i++){

element.innerHTML += content.charAt(i);

await new Promise(resolve=>setTimeout(resolve,speed));

}

}

/* ==========================================
   PAGE MAP
========================================== */

const pageEvents = {

1:{
text:document.getElementById("chapter1Text"),
button:document.getElementById("chapter1Next")
},

2:{
text:document.getElementById("chapter2Text"),
button:document.getElementById("chapter2Next")
},

3:{},

4:{
text:document.getElementById("chapter4Text"),
button:document.getElementById("chapter4Next")
},

5:{
button:document.getElementById("chapter5Next")
},

6:{
button:document.getElementById("chapter6Next")
},

7:{
text:document.getElementById("chapter7Text"),
button:document.getElementById("chapter7Next")
},

8:{}

};

/* ==========================================
   PLAY CURRENT PAGE
========================================== */

async function playCurrentPage(){

const page=pageEvents[currentPage];

if(!page) return;

if(page.button){

page.button.style.display="none";

}

if(page.text){

await typeWriter(page.text);

}

if(page.button){

page.button.style.display="inline-flex";

page.button.onclick=nextPage;

}

}

/* ==========================================
   AUTO BUTTONS
========================================== */

document.querySelectorAll(".luxury-btn").forEach(btn=>{

if(

btn.id==="openBook" ||

btn.id==="blowCandles"

)return;

if(

btn.id.includes("Next")

){

btn.onclick=nextPage;

}

});
/* ==========================================
   CAKE INTERACTION
========================================== */

const blowCandles = document.getElementById("blowCandles");
const flames = document.querySelectorAll(".flame");

let cakeFinished = false;

if(blowCandles){

blowCandles.onclick = ()=>{

if(cakeFinished) return;

cakeFinished = true;

flames.forEach(flame=>{

flame.style.transition="1.5s";

flame.style.opacity="0";

flame.style.transform="translateX(-50%) scale(.2)";

});

setTimeout(nextPage,2500);

};

}

/* ==========================================
   FLOATING PETALS
========================================== */

function createPetal(){

const petal=document.createElement("div");

petal.className="petal";

petal.style.left=Math.random()*100+"vw";

petal.style.animationDuration=
(8+Math.random()*4)+"s";

document.body.appendChild(petal);

petal.onanimationend=()=>petal.remove();

}

setInterval(createPetal,900);

/* ==========================================
   GOLDEN PARTICLES
========================================== */

function createParticle(){

const particle=document.createElement("div");

particle.className="particle";

particle.style.left=Math.random()*100+"vw";

particle.style.top=(60+Math.random()*40)+"vh";

particle.style.animationDuration=
(5+Math.random()*3)+"s";

document.body.appendChild(particle);

particle.onanimationend=()=>particle.remove();

}

setInterval(createParticle,1200);

/* ==========================================
   FINAL BUTTONS
========================================== */

const yesBtn=document.getElementById("yesForever");
const alwaysBtn=document.getElementById("alwaysForever");

if(yesBtn){

yesBtn.onclick=()=>{

setTimeout(nextPage,1200);

};

}

if(alwaysBtn){

alwaysBtn.onclick=()=>{

setTimeout(nextPage,1200);

};

}

/* ==========================================
   KEYBOARD
========================================== */

document.addEventListener("keydown",e=>{

if(e.key==="ArrowRight"){

nextPage();

}

if(e.key==="ArrowLeft"){

previousPage();

}

});

/* ==========================================
   START
========================================== */

window.onload=()=>{

showPage(0);

};
