// Password
const PASSWORD = "286094532170";

// Elements
const login = document.getElementById("login");
const ready = document.getElementById("ready");
const story = document.getElementById("story");
const popup = document.getElementById("popup");
const letterPage = document.getElementById("letterPage");

const unlockBtn = document.getElementById("unlockBtn");
const readyBtn = document.getElementById("readyBtn");
const yesBtn = document.getElementById("yesBtn");

const password = document.getElementById("password");
const error = document.getElementById("error");

const typeText = document.getElementById("typeText");

// Unlock Button
unlockBtn.addEventListener("click",()=>{

if(password.value===PASSWORD){

login.classList.remove("active");
ready.classList.add("active");

}else{

error.innerHTML="❌ Wrong Password";

}

});

// Ready Button

readyBtn.addEventListener("click",()=>{

ready.classList.remove("active");

story.classList.add("active");

typeWriter();

});

// Typewriter

const message=

"Someone very special is waiting for a beautiful surprise... ❤️";

let i=0;

function typeWriter(){

typeText.innerHTML="";

i=0;

typing();

}

function typing(){

if(i<message.length){

typeText.innerHTML+=message.charAt(i);

i++;

setTimeout(typing,60);

}else{

setTimeout(()=>{

popup.style.display="flex";

},1200);

}

}

// Popup Button

yesBtn.addEventListener("click", () => {

    popup.style.display = "none";

    story.classList.remove("active");

    letterPage.classList.add("active");

    const envelope = document.querySelector(".envelope");

    if (envelope) {
        envelope.classList.add("open");
    }

});

/* ===========================
   Floating Balloons
=========================== */

const colors = [
"#ff4d6d",
"#4d96ff",
"#6bff6b",
"#ffd93d",
"#ff66c4"
];

function createBalloon(){

const balloon=document.createElement("div");

balloon.className="balloon";

balloon.style.left=Math.random()*100+"vw";

balloon.style.background=
colors[Math.floor(Math.random()*colors.length)];

balloon.style.animationDuration=
(6+Math.random()*5)+"s";

document.body.appendChild(balloon);

setTimeout(()=>{
balloon.remove();
},11000);

}

setInterval(createBalloon,800);


/* ===========================
   Letter Animation
=========================== */

const letter = document.querySelector(".letter");

if (letter) {
    letter.style.opacity = "0";

    setTimeout(() => {
        letter.style.transition = "1.5s";
        letter.style.opacity = "1";
    }, 800);
}

/* ===========================
   Sparkle Effect
=========================== */

document.addEventListener("mousemove",(e)=>{

const star=document.createElement("div");

star.innerHTML="✨";

star.style.position="fixed";

star.style.left=e.clientX+"px";

star.style.top=e.clientY+"px";

star.style.pointerEvents="none";

star.style.fontSize="18px";

star.style.transition="1s";

document.body.appendChild(star);

setTimeout(()=>{

star.style.opacity="0";

star.style.transform="translateY(-20px)";

},10);

setTimeout(()=>{

star.remove();

},1000);

});
