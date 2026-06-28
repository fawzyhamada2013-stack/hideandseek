const startBtn=document.getElementById("startBtn");

const startScreen=document.getElementById("startScreen");

const player=document.getElementById("player");
const enemy=document.getElementById("enemy");

const stick=document.getElementById("stick");
const joystick=document.getElementById("joystick");

const hideTime=document.getElementById("hideTime");
const gameTime=document.getElementById("gameTime");
const status=document.getElementById("status");

const winScreen=document.getElementById("winScreen");
const loseScreen=document.getElementById("loseScreen");

let px=100;
let py=420;

let ex=980;
let ey=150;

let vx=0;
let vy=0;

let running=false;
let hunter=false;

let hide=10;
let time=60;

startBtn.onclick=function(){

startScreen.style.display="none";

running=true;

hideTimer();

requestAnimationFrame(loop);

};

function hideTimer(){

let t=setInterval(function(){

hide--;

hideTime.textContent=hide;

if(hide<=0){

clearInterval(t);

hunter=true;

status.textContent="مطاردة";

gameTimer();

}

},1000);

}

function gameTimer(){

let t=setInterval(function(){

if(!running){

clearInterval(t);

return;

}

time--;

gameTime.textContent=time;

if(time<=0){

running=false;

winScreen.classList.add("show");

clearInterval(t);

}

},1000);

}

joystick.addEventListener("touchstart",moveStick);
joystick.addEventListener("touchmove",moveStick);

joystick.addEventListener("touchend",function(){

vx=0;
vy=0;

stick.style.left="40px";
stick.style.top="40px";

});

function moveStick(e){

e.preventDefault();

const touch=e.touches[0];

const rect=joystick.getBoundingClientRect();

let dx=touch.clientX-(rect.left+60);
let dy=touch.clientY-(rect.top+60);

let d=Math.sqrt(dx*dx+dy*dy);

if(d>40){

dx=dx/d*40;
dy=dy/d*40;

}

stick.style.left=(40+dx)+"px";
stick.style.top=(40+dy)+"px";

vx=dx/8;
vy=dy/8;

}

function updatePlayer(){

px+=vx;
py+=vy;

if(px<0)px=0;
if(py<0)py=0;

if(px>window.innerWidth-60)px=window.innerWidth-60;
if(py>window.innerHeight-120)py=window.innerHeight-120;

player.style.left=px+"px";
player.style.top=py+"px";

}

function updateEnemy(){

if(!hunter)return;

let dx=px-ex;
let dy=py-ey;

let d=Math.sqrt(dx*dx+dy*dy);

if(d>1){

ex+=dx/d*2.2;
ey+=dy/d*2.2;

}

enemy.style.left=ex+"px";
enemy.style.top=ey+"px";

if(d<35){

running=false;

loseScreen.classList.add("show");

}

}

function loop(){

if(!running)return;

updatePlayer();

updateEnemy();

requestAnimationFrame(loop);

}