const navButtons = document.querySelectorAll(".nav-item");
const pages = document.querySelectorAll(".page");
function showPage(name){
  document.body.classList.toggle("lobby-mode",name==="home");
  pages.forEach(p=>p.classList.toggle("active",p.id===`page-${name}`));
  navButtons.forEach(b=>b.classList.toggle("active",b.dataset.page===name));
  window.scrollTo({top:0,behavior:"smooth"});
}
document.body.classList.toggle("lobby-mode",document.querySelector(".page.active")?.id==="page-home");
navButtons.forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.page)));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.go)));

const rarityTable=[
  {name:"BASIQUE",key:"basic",icon:"🧰",weight:50},
  {name:"RARE",key:"rare",icon:"🗃️",weight:28},
  {name:"ÉPIQUE",key:"epic",icon:"🎁",weight:15},
  {name:"MYTHIQUE",key:"mythic",icon:"💎",weight:5},
  {name:"LÉGENDAIRE",key:"legendary",icon:"👑",weight:2}
];
let taps=0, finished=false;
const chest=document.getElementById("chest-visual");
const chestName=document.getElementById("chest-name");
const tapCount=document.getElementById("tap-count");
const dots=[...document.querySelectorAll(".tap-dots i")];
const tapButton=document.getElementById("tap-chest");
const result=document.getElementById("chest-result");
function chooseRarity(){
  const roll=Math.random()*100;let total=0;
  for(const r of rarityTable){total+=r.weight;if(roll<total)return r;}
  return rarityTable[0];
}
function resetChest(){
  taps=0;finished=false;chest.textContent="🧰";chest.className="chest-big";
  chestName.textContent="COFFRE BASIQUE";tapCount.innerHTML='0 <span>/ 4 TAPES</span>';
  dots.forEach(d=>d.classList.remove("done"));tapButton.disabled=false;
  tapButton.textContent="TAPER SUR LE COFFRE";result.textContent="";
}
tapButton.addEventListener("click",()=>{
  if(finished)return;
  taps++;tapCount.innerHTML=`${taps} <span>/ 4 TAPES</span>`;
  dots[taps-1].classList.add("done");
  chest.classList.remove("hit");void chest.offsetWidth;chest.classList.add("hit");
  if(taps<4){result.textContent=["Le coffre tremble…","Une lueur apparaît…","Encore une tape !"][taps-1];return;}
  finished=true;
  const rarity=chooseRarity();
  chest.textContent=rarity.icon;chest.className="chest-big "+rarity.key;
  chestName.textContent="COFFRE "+rarity.name;
  result.textContent=rarity.key==="legendary"?"INCROYABLE ! UN TRÉSOR LÉGENDAIRE !":`Tu as obtenu un coffre ${rarity.name.toLowerCase()} !`;
  tapButton.disabled=true;tapButton.textContent="COFFRE OUVERT";
});
document.getElementById("reset-chest").addEventListener("click",resetChest);

const characterData={
  luffy:{name:"MONKEY D. LUFFY",short:"LUFFY",emoji:"👒",rarity:"BASIQUE",key:"basic",owned:true,level:1,treasures:0,description:"Le capitaine au chapeau de paille.",upgrade:"10 lingots + 10 points de pouvoir"},
  usopp:{name:"USOPP",short:"USOPP",emoji:"🎯",rarity:"RARE",key:"rare",owned:false,description:"Le tireur d'élite de l'équipage.",upgrade:"À découvrir après déblocage"},
  chopper:{name:"TONY TONY CHOPPER",short:"CHOPPER",emoji:"🦌",rarity:"RARE",key:"rare",owned:false,description:"Le médecin de l'équipage au chapeau de paille.",upgrade:"À découvrir après déblocage"},
  nami:{name:"NAMI",short:"NAMI",emoji:"🍊",rarity:"RARE",key:"rare",owned:false,description:"La navigatrice de l'équipage.",upgrade:"À découvrir après déblocage"},
  zoro:{name:"RORONOA ZORO",short:"ZORO",emoji:"⚔️",rarity:"MYTHIQUE",key:"mythic",owned:false,description:"Le sabreur de l'équipage au chapeau de paille.",upgrade:"À découvrir après déblocage"},
  sanji:{name:"SANJI",short:"SANJI",emoji:"🍳",rarity:"MYTHIQUE",key:"mythic",owned:false,description:"Le cuisinier de l'équipage au chapeau de paille.",upgrade:"À découvrir après déblocage"}
};
function selectCharacter(id){
  const character=characterData[id];if(!character)return;
  document.getElementById("detail-avatar").textContent=character.emoji;
  document.getElementById("detail-rarity").textContent=character.rarity+" · "+(character.owned?"DÉBLOQUÉ":"VERROUILLÉ");
  document.getElementById("detail-rarity").className="tag rarity-"+character.key;
  document.getElementById("detail-name").textContent=character.name;
  document.getElementById("detail-description").textContent=character.description;
  document.getElementById("detail-level").textContent=character.owned?character.level+" / 10":"—";
  document.getElementById("detail-treasures").textContent=character.owned?character.treasures.toLocaleString("fr-FR"):"—";
  document.getElementById("detail-status").textContent=character.owned?"DÉBLOQUÉ":"À DÉBLOQUER";
  document.getElementById("detail-progress-label").textContent=character.owned?"NIVEAU "+character.level+" SUR 10":"PAS ENCORE DÉBLOQUÉ";
  document.getElementById("detail-progress").style.width=character.owned?(character.level*10)+"%":"0%";
  document.getElementById("detail-upgrade").innerHTML=character.owned?"<span>Prochaine amélioration</span><b>"+character.upgrade+"</b>":"<span>Rareté</span><b>"+character.rarity+"</b>";
  document.querySelectorAll(".roster-card").forEach(card=>card.classList.toggle("selected",card.dataset.character===id));
}
document.querySelectorAll(".roster-card[data-character]").forEach(card=>card.addEventListener("click",()=>selectCharacter(card.dataset.character)));


// --- First playable arena prototype ---
(()=>{
 const canvas=document.getElementById("battle-canvas"); if(!canvas)return;
 const ctx=canvas.getContext("2d");
 const hpEl=document.getElementById("player-hp"), enemiesEl=document.getElementById("enemy-count"),scoreEl=document.getElementById("battle-score"),msg=document.getElementById("battle-message");
 const keys={}; let player, bots, score, ended, attackFlash=0, moveTouch={};
 const W=canvas.width,H=canvas.height;
 function reset(){player={x:W/2,y:H/2,r:17,hp:100,dir:0,attack:0};bots=[{x:150,y:110,hp:45,r:16},{x:750,y:120,hp:45,r:16},{x:720,y:410,hp:45,r:16}];score=0;ended=false;attackFlash=0;msg.textContent="Utilise les flèches ou ZQSD / WASD. Sur mobile, utilise les boutons.";updateHud();}
 function updateHud(){hpEl.textContent=player.hp;enemiesEl.textContent=bots.length;scoreEl.textContent=score;}
 function attack(){if(ended||player.attack>0)return;player.attack=22;attackFlash=12;let hit=false;bots=bots.filter(b=>{const dx=b.x-player.x,dy=b.y-player.y,d=Math.hypot(dx,dy),ang=Math.atan2(dy,dx),diff=Math.atan2(Math.sin(ang-player.dir),Math.cos(ang-player.dir));if(d<105&&Math.abs(diff)<.9){b.hp-=28;hit=true;if(b.hp<=0){score+=10;return false;}}return true;});if(hit)msg.textContent="Bien joué ! Ton attaque a touché.";if(!bots.length){ended=true;msg.textContent="Victoire ! Tous les adversaires sont battus. Recommence pour rejouer.";}updateHud();}
 function draw(){ctx.clearRect(0,0,W,H);ctx.fillStyle="#244b42";ctx.fillRect(0,0,W,H);ctx.strokeStyle="rgba(236,205,139,.14)";ctx.lineWidth=2;for(let x=20;x<W;x+=48){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke();}for(let y=20;y<H;y+=48){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke();}
 ctx.fillStyle="#b98a54";[[100,100,90,42],[650,70,150,48],[100,380,130,55],[600,380,180,60]].forEach(v=>{ctx.fillRect(...v);ctx.fillStyle="#76543a";ctx.fillRect(v[0]+10,v[1]+8,15,15);ctx.fillStyle="#b98a54";});
 ctx.fillStyle="#6a9b8a";ctx.fillRect(0,0,W,14);ctx.fillRect(0,H-14,W,14);ctx.fillRect(0,0,14,H);ctx.fillRect(W-14,0,14,H);
 bots.forEach(b=>{ctx.fillStyle="#d66f57";ctx.beginPath();ctx.arc(b.x,b.y,b.r,0,Math.PI*2);ctx.fill();ctx.fillStyle="#271f20";ctx.fillRect(b.x-18,b.y-27,36,5);ctx.fillStyle="#e7c56c";ctx.fillRect(b.x-18,b.y-27,36*Math.max(0,b.hp/45),5);ctx.fillStyle="#fff1d6";ctx.font="17px sans-serif";ctx.fillText("☠",b.x-8,b.y+6);});
 if(attackFlash>0){ctx.strokeStyle="#f4c35e";ctx.lineWidth=7;ctx.beginPath();ctx.arc(player.x,player.y,76,-.8,.8);ctx.stroke();attackFlash--;}
 ctx.save();ctx.translate(player.x,player.y);ctx.rotate(player.dir);ctx.fillStyle="#eab85e";ctx.beginPath();ctx.arc(0,0,player.r,0,Math.PI*2);ctx.fill();ctx.fillStyle="#5d3927";ctx.fillRect(-10,-20,20,8);ctx.fillStyle="#fff0ce";ctx.font="18px sans-serif";ctx.fillText("👒",-14,7);ctx.restore();
 if(ended){ctx.fillStyle="rgba(8,17,21,.55)";ctx.fillRect(0,0,W,H);ctx.fillStyle="#fff1d6";ctx.font="bold 38px sans-serif";ctx.textAlign="center";ctx.fillText("VICTOIRE !",W/2,H/2);ctx.textAlign="start";}
 }
 function tick(){if(!ended){let dx=0,dy=0;if(keys.ArrowUp||keys.w||keys.z||moveTouch.up)dy--;if(keys.ArrowDown||keys.s||moveTouch.down)dy++;if(keys.ArrowLeft||keys.a||keys.q||moveTouch.left)dx--;if(keys.ArrowRight||keys.d||moveTouch.right)dx++;if(dx||dy){const l=Math.hypot(dx,dy);dx/=l;dy/=l;player.x=Math.max(35,Math.min(W-35,player.x+dx*3.2));player.y=Math.max(35,Math.min(H-35,player.y+dy*3.2));player.dir=Math.atan2(dy,dx);}
 bots.forEach(b=>{const dx=player.x-b.x,dy=player.y-b.y,d=Math.hypot(dx,dy);if(d>27){b.x+=dx/d*.75;b.y+=dy/d*.75;}else if(Math.random()<.025){player.hp=Math.max(0,player.hp-5);updateHud();if(!player.hp){ended=true;msg.textContent="Tu as été vaincu. Appuie sur Recommencer.";}}});if(player.attack>0)player.attack--;}
 draw();requestAnimationFrame(tick);}
 document.addEventListener("keydown",e=>{if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," "].includes(e.key))e.preventDefault();keys[e.key]=true;if(e.key===" " )attack();});
 document.addEventListener("keyup",e=>keys[e.key]=false);
 document.getElementById("attack-button").addEventListener("click",attack);
 document.getElementById("restart-battle").addEventListener("click",reset);
 document.querySelectorAll("[data-move]").forEach(b=>{const k=b.dataset.move;b.addEventListener("pointerdown",e=>{e.preventDefault();moveTouch[k]=true;});["pointerup","pointerleave","pointercancel"].forEach(ev=>b.addEventListener(ev,()=>moveTouch[k]=false));});
 reset();tick();
})();


/* Launch screen: short branded loading before entering the lobby. */
(()=>{const loader=document.getElementById("game-loader");if(!loader)return;const finish=()=>loader.classList.add("done");window.addEventListener("load",()=>setTimeout(finish,1450),{once:true});setTimeout(finish,2600);})();


/* Update the rotate-phone prompt immediately after device rotation. */
(()=> {
  const updateOrientation = () => {
    const isSmallScreen = Math.max(window.innerWidth, window.innerHeight) <= 1100;
    const isPortrait = window.innerHeight > window.innerWidth;
    document.body.classList.toggle("portrait-mode", isSmallScreen && isPortrait);
    document.body.classList.toggle("landscape-mode", isSmallScreen && !isPortrait);
  };
  updateOrientation();
  window.addEventListener("resize", updateOrientation, {passive:true});
  window.addEventListener("orientationchange", () => setTimeout(updateOrientation, 120), {passive:true});
  if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", updateOrientation, {passive:true});
  }
  if (screen.orientation && screen.orientation.addEventListener) {
    screen.orientation.addEventListener("change", updateOrientation);
  }
})();


/* Keep the full-screen lobby fitted to the visible viewport (mobile browser bars included). */
(()=>{
  const setAppHeight=()=>{
    const height=window.visualViewport?.height||window.innerHeight;
    document.documentElement.style.setProperty("--app-height",height+"px");
  };
  setAppHeight();
  window.addEventListener("resize",setAppHeight,{passive:true});
  window.addEventListener("orientationchange",()=>requestAnimationFrame(setAppHeight),{passive:true});
  window.visualViewport?.addEventListener("resize",setAppHeight,{passive:true});
  window.visualViewport?.addEventListener("scroll",setAppHeight,{passive:true});
})();


/* Android Chrome fullscreen: user gesture is required to hide browser chrome. */
(()=>{
  const button=document.getElementById("fullscreen-toggle");
  if(!button)return;
  const sync=()=>{
    const active=!!document.fullscreenElement;
    button.textContent=active?"⤢":"⛶";
    button.setAttribute("aria-label",active?"Quitter le plein écran":"Activer le plein écran");
    button.title=active?"Quitter le plein écran":"Plein écran";
  };
  button.addEventListener("click",async()=>{
    try{
      if(document.fullscreenElement){await document.exitFullscreen();}
      else if(document.documentElement.requestFullscreen){await document.documentElement.requestFullscreen();}
      else {button.title="Plein écran non pris en charge par ce navigateur";}
    }catch(error){
      button.title="Le navigateur a refusé le plein écran. Essaie depuis Chrome.";
    }
    sync();
  });
  document.addEventListener("fullscreenchange",sync);
  sync();
})();


/* When the phone is held upright, display the game rotated sideways. */
(()=>{
  const updateVirtualOrientation=()=>{
    const small=Math.max(window.innerWidth,window.innerHeight)<=1100;
    const portrait=window.innerHeight>window.innerWidth;
    const active=small&&portrait;
    document.body.classList.toggle("virtual-landscape",active);
    document.body.classList.toggle("portrait-mode",active);
    document.body.classList.toggle("landscape-mode",small&&!portrait);
    const h=window.visualViewport?.height||window.innerHeight;
    document.documentElement.style.setProperty("--virtual-landscape-height",h+"px");
  };
  updateVirtualOrientation();
  window.addEventListener("resize",updateVirtualOrientation,{passive:true});
  window.addEventListener("orientationchange",()=>requestAnimationFrame(updateVirtualOrientation),{passive:true});
  window.visualViewport?.addEventListener("resize",updateVirtualOrientation,{passive:true});
})();


/* Installable app support: prompt installation and cache the game shell. */
(()=>{
  let installPrompt=null;
  const installButton=document.getElementById("install-app-toggle");
  const standalone=window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===true;
  if(installButton){
    if(standalone){installButton.hidden=true;}
    window.addEventListener("beforeinstallprompt",event=>{
      event.preventDefault();
      installPrompt=event;
      installButton.hidden=false;
    });
    installButton.addEventListener("click",async()=>{
      if(!installPrompt)return;
      installPrompt.prompt();
      await installPrompt.userChoice;
      installPrompt=null;
      installButton.hidden=true;
    });
    window.addEventListener("appinstalled",()=>{installButton.hidden=true;});
  }
  if("serviceWorker" in navigator){
    window.addEventListener("load",()=>{
      navigator.serviceWorker.register("./sw.js").catch(()=>{});
    });
  }
})();
