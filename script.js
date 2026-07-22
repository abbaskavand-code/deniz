/*====================================
      DENIZ GAME REPAIR
      SCRIPT.JS
====================================*/

/*===============
LOADER
================*/

window.addEventListener("load",function(){

const loader=document.getElementById("loader");

if(loader){

setTimeout(function(){

loader.style.opacity="0";

loader.style.visibility="hidden";

setTimeout(function(){

loader.remove();

},600);

},1200);

}

});

/*===============
TOP BUTTON
================*/

const topBtn=document.getElementById("topBtn");

window.addEventListener("scroll",function(){

if(window.scrollY>400){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

});

topBtn.onclick=function(){

window.scrollTo({

top:0,

behavior:"smooth"

});

};

/*===============
SCROLL ANIMATION
================*/

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},{threshold:.15});

document.querySelectorAll("section").forEach(section=>{

section.classList.add("hidden");

observer.observe(section);

});

/*===============
COUNTER
================*/

const counters=document.querySelectorAll(".counter");

counters.forEach(counter=>{

const update=()=>{

const target=+counter.innerText;

const current=+counter.getAttribute("data-count")||0;

const increment=target/80;

if(current<target){

const value=Math.ceil(current+increment);

counter.setAttribute("data-count",value);

counter.innerText=value;

requestAnimationFrame(update);

}else{

counter.innerText=target;

}

};

update();

});

/*====================================
        FAQ
====================================*/

const faqButtons=document.querySelectorAll(".faq-question");

faqButtons.forEach(button=>{

button.addEventListener("click",()=>{

const item=button.parentElement;

item.classList.toggle("active");

});

});

/*====================================
        CONTACT FORM
====================================*/

const form=document.querySelector("form");

if(form){

form.addEventListener("submit",function(e){

e.preventDefault();

alert("✅ درخواست شما با موفقیت ثبت شد.");

form.reset();

});

}

/*====================================
        CUSTOM CURSOR
====================================*/

const cursor=document.querySelector(".cursor");

const cursor2=document.querySelector(".cursor2");

document.addEventListener("mousemove",function(e){

if(cursor && cursor2){

cursor.style.left=e.clientX+"px";

cursor.style.top=e.clientY+"px";

cursor2.style.left=e.clientX+"px";

cursor2.style.top=e.clientY+"px";

}

});

/*====================================
        GALLERY EFFECT
====================================*/

const galleryImages=document.querySelectorAll(".gallery img");

galleryImages.forEach(img=>{

img.addEventListener("click",()=>{

const overlay=document.createElement("div");

overlay.style.position="fixed";

overlay.style.left="0";

overlay.style.top="0";

overlay.style.width="100%";

overlay.style.height="100%";

overlay.style.background="rgba(0,0,0,.9)";

overlay.style.display="flex";

overlay.style.justifyContent="center";

overlay.style.alignItems="center";

overlay.style.zIndex="999999";

const image=document.createElement("img");

image.src=img.src;

image.style.maxWidth="90%";

image.style.maxHeight="90%";

image.style.borderRadius="20px";

overlay.appendChild(image);

document.body.appendChild(overlay);

overlay.onclick=function(){

overlay.remove();

};

});

});

/*====================================
        NAVBAR ACTIVE LINK
====================================*/

const sections=document.querySelectorAll("section");
const navLinks=document.querySelectorAll(".navbar ul li a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const sectionTop=section.offsetTop-150;

const sectionHeight=section.clientHeight;

if(scrollY>=sectionTop){

current=section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")=="#"+current){

link.classList.add("active");

}

});

});

/*====================================
        CARD HOVER EFFECT
====================================*/

const cards=document.querySelectorAll(".card");

cards.forEach(card=>{

card.addEventListener("mousemove",(e)=>{

const rect=card.getBoundingClientRect();

const x=e.clientX-rect.left;

const y=e.clientY-rect.top;

card.style.background=

`radial-gradient(circle at ${x}px ${y}px,
rgba(0,200,255,.25),
rgba(17,28,47,.95))`;

});

card.addEventListener("mouseleave",()=>{

card.style.background="rgba(255,255,255,.05)";

});

});

/*====================================
        HERO IMAGE EFFECT
====================================*/

const heroImage=document.querySelector(".hero-right img");

window.addEventListener("mousemove",(e)=>{

if(heroImage){

const x=(window.innerWidth/2-e.pageX)/40;

const y=(window.innerHeight/2-e.pageY)/40;

heroImage.style.transform=

`translate(${x}px,${y}px)`;

}

});

/*====================================
        NAVBAR SHADOW
====================================*/

window.addEventListener("scroll",()=>{

const header=document.querySelector("header");

if(window.scrollY>60){

header.style.boxShadow="0 0 25px rgba(0,200,255,.25)";

}else{

header.style.boxShadow="none";

}

});

/*====================================
        BUTTON RIPPLE EFFECT
====================================*/

document.querySelectorAll(".btn,.btn2").forEach(button=>{

button.addEventListener("click",(e)=>{

const ripple=document.createElement("span");

const rect=button.getBoundingClientRect();

const size=Math.max(rect.width,rect.height);

ripple.style.width=size+"px";

ripple.style.height=size+"px";

ripple.style.left=e.clientX-rect.left-size/2+"px";

ripple.style.top=e.clientY-rect.top-size/2+"px";

ripple.classList.add("ripple");

button.appendChild(ripple);

setTimeout(()=>{

ripple.remove();

},600);

});

});

/*====================================
        TYPE WRITER EFFECT
====================================*/

const heroTitle=document.querySelector(".hero-left h1 span");

if(heroTitle){

const text=heroTitle.innerText;

heroTitle.innerText="";

let i=0;

function typing(){

if(i<text.length){

heroTitle.innerHTML+=text.charAt(i);

i++;

setTimeout(typing,80);

}

}

setTimeout(typing,1500);

}

/*====================================
        PAGE FADE IN
====================================*/

document.body.style.opacity="0";

window.addEventListener("load",()=>{

document.body.style.transition="opacity .8s";

document.body.style.opacity="1";

});

/*====================================
        PREVENT IMAGE DRAG
====================================*/

document.querySelectorAll("img").forEach(img=>{

img.draggable=false;

});

/*====================================
        DISABLE RIGHT CLICK
====================================*/

document.addEventListener("contextmenu",function(e){

e.preventDefault();

});

/*====================================
        KEYBOARD SHORTCUT BLOCK
====================================*/

document.addEventListener("keydown",function(e){

if(e.key==="F12"){

e.preventDefault();

}

if(e.ctrlKey && e.shiftKey && e.key==="I"){

e.preventDefault();

}

if(e.ctrlKey && e.shiftKey && e.key==="J"){

e.preventDefault();

}

if(e.ctrlKey && e.key==="U"){

e.preventDefault();

}

});

/*====================================
        LOADING PROGRESS
====================================*/

window.addEventListener("scroll",()=>{

const scrollTop=document.documentElement.scrollTop;

const scrollHeight=document.documentElement.scrollHeight-document.documentElement.clientHeight;

const progress=(scrollTop/scrollHeight)*100;

document.documentElement.style.setProperty("--scroll",progress+"%");

});

/*====================================
        CONSOLE MESSAGE
====================================*/

console.clear();

console.log("%cDENIZ GAME REPAIR","font-size:30px;color:#00c8ff;font-weight:bold;");

console.log("%cWebsite Designed Professionally","font-size:16px;color:white;");

/*====================================
        END
====================================*/