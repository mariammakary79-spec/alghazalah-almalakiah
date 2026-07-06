//======================================
// LOADER
//======================================

window.addEventListener("load",()=>{

const loader=document.querySelector(".loader");

if(loader){

loader.classList.add("hide");

setTimeout(()=>{

loader.style.display="none";

},600);

}

});

//======================================
// NAVBAR
//======================================

const navbar=document.querySelector(".navbar");

window.addEventListener("scroll",()=>{

if(window.scrollY>80){

navbar.classList.add("scrolled");

}else{

navbar.classList.remove("scrolled");

}

});

//======================================
// SMOOTH SCROLL
//======================================

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

anchor.addEventListener("click",function(e){

e.preventDefault();

const target=document.querySelector(this.getAttribute("href"));

if(target){

target.scrollIntoView({

behavior:"smooth"

});

}

});

});

//======================================
// COUNTER
//======================================

const counters=document.querySelectorAll(".counter");

let counterStarted=false;

function startCounters(){

counters.forEach(counter=>{

const target=+counter.dataset.target;

let count=0;

const increment=target/120;

function update(){

count+=increment;

if(count<target){

counter.innerHTML=Math.floor(count);

requestAnimationFrame(update);

}else{

counter.innerHTML=target+"+";

}

}

update();

});

}

window.addEventListener("scroll",()=>{

const section=document.querySelector(".statistics");

if(!section)return;

if(window.scrollY>section.offsetTop-500&&!counterStarted){

counterStarted=true;

startCounters();

}

});
//======================================
// SCROLL REVEAL
//======================================

const observer=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform="translateY(0)";

}

});

},{threshold:.15});

document.querySelectorAll(
".feature-box,.product-card,.why-card,.gallery-item,.industry-card,.stat-card,.info-item"
).forEach(el=>{

el.style.opacity="0";
el.style.transform="translateY(60px)";
el.style.transition=".8s ease";

observer.observe(el);

});

//======================================
// ACTIVE MENU
//======================================

const sections=document.querySelectorAll("section");
const navLinks=document.querySelectorAll(".nav-link");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const top=section.offsetTop-150;

if(window.scrollY>=top){

current=section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

});

//======================================
// PARALLAX HERO
//======================================

window.addEventListener("scroll",()=>{

const hero=document.querySelector(".hero");

if(hero){

hero.style.backgroundPosition=`center ${window.scrollY*0.35}px`;

}

});

//======================================
// CONTACT FORM
//======================================

const form=document.querySelector(".contact-form");

if(form){

form.addEventListener("submit",function(e){

e.preventDefault();

alert("Thank you! Your request has been sent successfully.");

this.reset();

});

}
//======================================
// MOUSE GLOW
//======================================

const glow=document.createElement("div");

glow.className="mouse-glow";

document.body.appendChild(glow);

document.addEventListener("mousemove",(e)=>{

glow.style.left=e.clientX+"px";

glow.style.top=e.clientY+"px";

});

//======================================
// PRODUCT 3D EFFECT
//======================================

document.querySelectorAll(".product-card").forEach(card=>{

card.addEventListener("mousemove",(e)=>{

const rect=card.getBoundingClientRect();

const x=e.clientX-rect.left;

const y=e.clientY-rect.top;

const rotateY=((x/rect.width)-0.5)*14;

const rotateX=((y/rect.height)-0.5)*-14;

card.style.transform=`
perspective(900px)
rotateX(${rotateX}deg)
rotateY(${rotateY}deg)
translateY(-10px)
`;

});

card.addEventListener("mouseleave",()=>{

card.style.transform="perspective(900px) rotateX(0deg) rotateY(0deg)";

});

});

//======================================
// GALLERY ZOOM
//======================================

document.querySelectorAll(".gallery-item img").forEach(img=>{

img.addEventListener("click",()=>{

window.open(img.src,"_blank");

});

});

//======================================
// COPYRIGHT YEAR
//======================================

const copy=document.querySelector(".copyright");

if(copy){

copy.innerHTML=`© ${new Date().getFullYear()} Alghazalah Almalakiah. All Rights Reserved.`;

}

//======================================
// BUTTON RIPPLE
//======================================

document.querySelectorAll(".btn-gold,.btn-outline,.btn-whatsapp").forEach(btn=>{

btn.addEventListener("click",function(e){

const ripple=document.createElement("span");

const rect=this.getBoundingClientRect();

const size=Math.max(rect.width,rect.height);

ripple.style.width=size+"px";
ripple.style.height=size+"px";

ripple.style.left=(e.clientX-rect.left-size/2)+"px";
ripple.style.top=(e.clientY-rect.top-size/2)+"px";

ripple.classList.add("ripple");

this.appendChild(ripple);

setTimeout(()=>{

ripple.remove();

},600);

});

});

console.log("Alghazalah Almalakiah Premium Website Loaded Successfully.");
