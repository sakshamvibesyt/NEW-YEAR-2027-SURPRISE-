const form=document.getElementById("wishForm"),intro=document.getElementById("intro"),loading=document.getElementById("loading"),reveal=document.getElementById("reveal");
const nameInput=document.getElementById("friendName"),wishInput=document.getElementById("wish"),loadingText=document.getElementById("loadingText");
let savedName="",savedWish="",savedInstagram="",mood="glow";
const instaInput=document.getElementById("instagramUser"),avatarImage=document.getElementById("avatarImage"),revealAvatar=document.getElementById("revealAvatar"),avatarCaption=document.getElementById("avatarCaption");
const defaultAvatar="/static/cute-avatar.svg";
function setAvatar(username){
  const clean=(username||"").trim().replace(/^@/,"").replace(/[^a-zA-Z0-9._]/g,"").slice(0,30);
  const url=clean ? "https://unavatar.io/instagram/"+encodeURIComponent(clean)+"?fallback="+encodeURIComponent(location.origin+defaultAvatar) : defaultAvatar;
  avatarImage.src=url;revealAvatar.src=url;
  avatarCaption.textContent=clean ? "@"+clean+" · avatar loading…" : "A little cute magic ✨";
}
instaInput.addEventListener("input",()=>setAvatar(instaInput.value));
avatarImage.addEventListener("load",()=>{avatarCaption.textContent=instaInput.value.trim() ? "@"+instaInput.value.trim().replace(/^@/,"")+" ✨" : "A little cute magic ✨"});
avatarImage.addEventListener("error",()=>{
  const username=(instaInput.value||"").trim().replace(/^@/,"");
  if(username && !avatarImage.dataset.retried){
    avatarImage.dataset.retried="1";
    avatarImage.src="https://unavatar.io/instagram/"+encodeURIComponent(username)+"?fallback="+encodeURIComponent(location.origin+defaultAvatar)+"&refresh=1";
  }else{
    avatarImage.src=defaultAvatar;revealAvatar.src=defaultAvatar;avatarCaption.textContent="Instagram DP couldn't load · cute avatar shown ✨";
  }
});
avatarImage.addEventListener("load",()=>{avatarImage.dataset.retried="";});

revealAvatar.addEventListener("error",()=>{revealAvatar.src=defaultAvatar});
setAvatar("");
document.querySelectorAll(".mood").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".mood").forEach(b=>b.classList.remove("selected"));btn.classList.add("selected");mood=btn.dataset.mood;}));
form.addEventListener("submit",e=>{e.preventDefault();savedName=nameInput.value.trim().slice(0,32);savedWish=wishInput.value.trim().slice(0,90);savedInstagram=instaInput.value.trim().replace(/^@/,"").slice(0,30);if(!savedName){nameInput.focus();return}intro.classList.add("hidden");loading.classList.remove("hidden");const lines=["Gathering the good vibes...","Setting the stars in place...","Preparing your fireworks...","Your moment is almost here..."];let i=0;loadingText.textContent=lines[0];const ticker=setInterval(()=>{i++;loadingText.textContent=lines[Math.min(i,lines.length-1)]},580);setTimeout(()=>{clearInterval(ticker);showReveal()},2600)});
function showReveal(){loading.classList.add("hidden");reveal.classList.remove("hidden");reveal.classList.remove("blast");void reveal.offsetWidth;reveal.classList.add("blast");document.body.classList.toggle("mood-purple",mood==="purple");document.body.classList.toggle("mood-party",mood==="party");document.getElementById("displayName").textContent=savedName;setAvatar(savedInstagram);document.getElementById("message").textContent="May 2027 bring you meaningful memories, exciting opportunities, genuine happiness and the courage to chase every dream. May your hard work turn into success, your days be filled with peace, and your year be brighter than ever. Keep shining! ✨";document.getElementById("wishChip").textContent=savedWish||"More laughter, beautiful surprises and unforgettable moments.";fireworks();const avatarBox=document.getElementById("revealAvatarWrap").getBoundingClientRect();for(let k=0;k<4;k++)setTimeout(()=>burst(avatarBox.left+avatarBox.width*(.15+Math.random()*.7),avatarBox.top+avatarBox.height*(.15+Math.random()*.7)),k*260)}
document.getElementById("again").addEventListener("click",()=>{reveal.classList.add("hidden");intro.classList.remove("hidden");document.body.classList.remove("mood-purple","mood-party");nameInput.value=savedName;wishInput.value=savedWish;instaInput.value=savedInstagram;setAvatar(savedInstagram);});
document.getElementById("share").addEventListener("click",async()=>{const text=`Happy New Year 2027 from Drama Team! ${savedName}, wishing you a beautiful year full of happiness and success. ✨`;if(navigator.share){try{await navigator.share({title:"Happy New Year 2027 · Drama Team",text,url:location.href})}catch(e){}}else if(navigator.clipboard){try{await navigator.clipboard.writeText(text+" "+location.href);const b=document.querySelector("#share span");b.textContent="Copied to clipboard!";setTimeout(()=>b.textContent="Share this moment",1800)}catch(e){alert(text)}}else{alert(text)}});
const canvas=document.getElementById("sky"),ctx=canvas.getContext("2d");let particles=[],w=0,h=0,dpr=1,raf=0;
function resize(){dpr=Math.min(window.devicePixelRatio||1,2);w=innerWidth;h=innerHeight;canvas.width=w*dpr;canvas.height=h*dpr;canvas.style.width=w+"px";canvas.style.height=h+"px";ctx.setTransform(dpr,0,0,dpr,0,0)}addEventListener("resize",resize);resize();
function burst(x,y){for(let i=0;i<54;i++){const a=Math.random()*Math.PI*2,s=1.1+Math.random()*3.6;particles.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:55+Math.random()*25,max:80,size:1+Math.random()*2.2,hue:[42,275,320][Math.floor(Math.random()*3)]})}}
function fireworks(){
  // Multi-stage celebration: colorful booms, gold spark showers and sky-shoot trails.
  burst(w*.5,h*.28);setTimeout(()=>burst(w*.2,h*.25),240);
  setTimeout(()=>burst(w*.8,h*.22),500);setTimeout(()=>burst(w*.5,h*.16),800);
  setTimeout(()=>burst(w*.35,h*.34),1150);setTimeout(()=>burst(w*.68,h*.3),1450);
  for(let n=0;n<5;n++)setTimeout(()=>launchRocket(),n*430);
  if(!raf)animate()
}
function launchRocket(){
  const x=w*(.12+Math.random()*.76), targetY=h*(.12+Math.random()*.28);
  const rocket={x,y:h+8,vx:(Math.random()-.5)*1.8,vy:-7-Math.random()*3,life:100,max:100,size:2,hue:[42,275,320,190][Math.floor(Math.random()*4)],rocket:true,targetY};
  particles.push(rocket);
}
function animate(){ctx.clearRect(0,0,w,h);particles=particles.filter(p=>p.life>0);for(const p of particles){
  if(p.rocket){
    p.x+=p.vx;p.y+=p.vy;
    ctx.globalAlpha=.65;ctx.strokeStyle=`hsl(${p.hue},95%,75%)`;ctx.lineWidth=2;
    ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x-p.vx*3,p.y-p.vy*3);ctx.stroke();
    if(p.y<=p.targetY){p.rocket=false;p.life=0;burst(p.x,p.y)}
  }else{
    p.x+=p.vx;p.y+=p.vy;p.vy+=.025;p.vx*=.987;p.life--;
    ctx.globalAlpha=Math.max(0,p.life/p.max);ctx.fillStyle=`hsl(${p.hue},90%,75%)`;
    ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fill()
  }
}ctx.globalAlpha=1;if(particles.length)raf=requestAnimationFrame(animate);else{cancelAnimationFrame(raf);raf=0}}

// Decorative celebration-vibe counter (not a real visitor analytics count).
const liveCountEl = document.getElementById("liveCount");
let vibeCount = 728;
function updateVibeCount(){
  const delta = Math.floor(Math.random()*17)-8;
  vibeCount = Math.max(500, Math.min(999, vibeCount + delta));
  if(liveCountEl) liveCountEl.textContent = String(vibeCount);
}
setInterval(updateVibeCount, 2300);


// Premium celebration popups, mini-toasts and ambient sky-shoots.
const celebrationLayer = document.getElementById("celebrationLayer");
const popupCard = document.getElementById("celebrationCard");
const popupIcon = document.getElementById("popupIcon");
const popupEyebrow = document.getElementById("popupEyebrow");
const popupTitle = document.getElementById("popupTitle");
const popupText = document.getElementById("popupText");
const popupClose = document.getElementById("popupClose");
const popupOk = document.getElementById("popupOk");
let popupQueue = [], popupBusy = false;

function showCelebrationPopup(item) {
  popupQueue.push(item);
  if (popupBusy) return;
  popupBusy = true;
  const next = () => {
    const data = popupQueue.shift();
    if (!data) { popupBusy = false; celebrationLayer.classList.remove("visible"); return; }
    popupIcon.textContent = data.icon;
    popupEyebrow.textContent = data.eyebrow;
    popupTitle.textContent = data.title;
    popupText.textContent = data.text;
    popupOk.textContent = data.button || "LET'S GO ✨";
    celebrationLayer.classList.add("visible");
    popupCard.classList.remove("popup-enter");
    void popupCard.offsetWidth;
    popupCard.classList.add("popup-enter");
    const finish = () => {
      popupClose.removeEventListener("click", finish);
      popupOk.removeEventListener("click", finish);
      celebrationLayer.classList.remove("visible");
      setTimeout(next, 220);
    };
    popupClose.addEventListener("click", finish, {once:true});
    popupOk.addEventListener("click", finish, {once:true});
  };
  next();
}
celebrationLayer.addEventListener("click", e => {
  if (e.target === celebrationLayer) popupClose.click();
});

function miniToast(icon, message) {
  const stack = document.getElementById("toastStack");
  const item = document.createElement("div");
  item.className = "mini-toast";
  const mark = document.createElement("span");
  mark.textContent = icon;
  const copy = document.createElement("strong");
  copy.textContent = message;
  item.append(mark, copy);
  stack.appendChild(item);
  setTimeout(() => { item.classList.add("toast-out"); setTimeout(() => item.remove(), 400); }, 2600);
}

// A gentle ambient rocket now and then; the full fireworks show remains on reveal.
setInterval(() => {
  if (document.hidden || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (Math.random() < .72) launchRocket();
  if (!raf && particles.length) animate();
}, 4200);

const originalShowReveal = showReveal;
showReveal = function() {
  originalShowReveal();
  showCelebrationPopup({
    icon:"🎆", eyebrow:"THE NIGHT IS YOURS",
    title:"A sky full of good wishes!",
    text:"Your 2027 surprise is ready. Watch the colours, enjoy the sparkle and make this moment unforgettable.",
    button:"SHOW MY SURPRISE ✨"
  });
  setTimeout(() => miniToast("🎇", "Fireworks are lighting up your 2027!"), 900);
  setTimeout(() => miniToast("🥂", "New year. New memories. New magic."), 2200);
};

form.addEventListener("submit", () => {
  setTimeout(() => miniToast("✨", "Your celebration is being prepared…"), 350);
});
document.getElementById("again").addEventListener("click", () => {
  miniToast("🎉", "Let's make another magical moment!");
});
