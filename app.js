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
