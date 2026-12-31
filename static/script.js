const form=document.getElementById("wishForm"),intro=document.getElementById("intro"),loading=document.getElementById("loading"),reveal=document.getElementById("reveal");
const nameInput=document.getElementById("friendName"),wishInput=document.getElementById("wish");
const loadingText=document.getElementById("loadingText");
let savedName="",savedWish="";
form.addEventListener("submit",e=>{
 e.preventDefault(); savedName=nameInput.value.trim().slice(0,32); savedWish=wishInput.value.trim().slice(0,90);
 if(!savedName){nameInput.focus();return}
 intro.classList.add("hidden");loading.classList.remove("hidden");
 const lines=["Wrapping your surprise...","Sprinkling some stardust...","Getting the fireworks ready...","Almost there!"];
 let i=0;loadingText.textContent=lines[0];const ticker=setInterval(()=>{i++;loadingText.textContent=lines[Math.min(i,lines.length-1)]},560);
 setTimeout(()=>{clearInterval(ticker);showReveal()},2450);
});
function showReveal(){
 loading.classList.add("hidden");reveal.classList.remove("hidden");reveal.classList.remove("blast");void reveal.offsetWidth;reveal.classList.add("blast");
 document.getElementById("displayName").textContent=savedName;
 document.getElementById("message").textContent=`May 2027 bring you beautiful memories, new adventures, good health, success and countless reasons to smile. Keep being your wonderful self. Here's to fresh beginnings and brighter days ahead! ✨`;
 const chip=document.getElementById("wishChip");chip.textContent=savedWish?`Your wish for 2027: “${savedWish}”`:"A year full of little moments and big happiness 💫";chip.style.display="inline-block";
 fireworks();
}
document.getElementById("again").addEventListener("click",()=>{reveal.classList.add("hidden");intro.classList.remove("hidden");nameInput.value=savedName;wishInput.value=savedWish;});
const canvas=document.getElementById("sky"),ctx=canvas.getContext("2d");let w,h,particles=[];
function resize(){w=canvas.width=innerWidth*devicePixelRatio;h=canvas.height=innerHeight*devicePixelRatio;canvas.style.width=innerWidth+"px";canvas.style.height=innerHeight+"px";ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0)}
addEventListener("resize",resize);resize();
function burst(x,y){for(let i=0;i<65;i++){let a=Math.random()*Math.PI*2,s=1.2+Math.random()*4.2;particles.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:55+Math.random()*25,max:80,size:1.5+Math.random()*2.5,hue:Math.random()<.5?320:270})}}
let running=false;
function fireworks(){burst(innerWidth*.5,innerHeight*.35);setTimeout(()=>burst(innerWidth*.22,innerHeight*.25),250);setTimeout(()=>burst(innerWidth*.78,innerHeight*.27),500);setTimeout(()=>burst(innerWidth*.5,innerHeight*.18),850);if(!running){running=true;animate()}}
function animate(){ctx.clearRect(0,0,innerWidth,innerHeight);particles=particles.filter(p=>p.life>0);particles.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.035;p.vx*=.985;p.life--;ctx.globalAlpha=Math.max(0,p.life/p.max);ctx.fillStyle=`hsl(${p.hue},95%,${70+Math.random()*15}%)`;ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fill()});ctx.globalAlpha=1;if(particles.length)requestAnimationFrame(animate);else running=false}
