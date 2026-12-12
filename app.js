const navButtons = document.querySelectorAll(".nav-item");
const pages = document.querySelectorAll(".page");
function showPage(name){
  pages.forEach(p=>p.classList.toggle("active",p.id===`page-${name}`));
  navButtons.forEach(b=>b.classList.toggle("active",b.dataset.page===name));
  window.scrollTo({top:0,behavior:"smooth"});
}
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
