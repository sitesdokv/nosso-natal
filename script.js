// DATA DO INÍCIO OFICIAL DO NAMORO: 09/04/2026
const START_DATE = new Date(2026, 3, 9, 0, 0, 0); // JavaScript conta janeiro como mês 0

function updateCounter(){
  const now=new Date();
  if(now<START_DATE){
    ["years","months","days","hours","minutes","seconds"].forEach(id=>document.getElementById(id).textContent="0");
    return;
  }
  let years=now.getFullYear()-START_DATE.getFullYear();
  let months=now.getMonth()-START_DATE.getMonth();
  let days=now.getDate()-START_DATE.getDate();
  if(days<0){months--;days+=new Date(now.getFullYear(),now.getMonth(),0).getDate();}
  if(months<0){years--;months+=12;}
  document.getElementById("years").textContent=years;
  document.getElementById("months").textContent=months;
  document.getElementById("days").textContent=days;
  document.getElementById("hours").textContent=String(now.getHours()).padStart(2,"0");
  document.getElementById("minutes").textContent=String(now.getMinutes()).padStart(2,"0");
  document.getElementById("seconds").textContent=String(now.getSeconds()).padStart(2,"0");
}
updateCounter();setInterval(updateCounter,1000);

// Neve discreta
const snow=document.getElementById("snow");
for(let i=0;i<24;i++){
  const f=document.createElement("span");f.className="flake";f.textContent="❄";
  f.style.left=Math.random()*100+"%";f.style.opacity=.25+Math.random()*.55;
  f.style.animationDuration=9+Math.random()*12+"s";f.style.animationDelay=-Math.random()*18+"s";
  snow.appendChild(f);
}

// Cartinha
const modal=document.getElementById("letterModal");
function openLetter(){modal.classList.add("show");modal.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";}
function closeLetter(){modal.classList.remove("show");modal.setAttribute("aria-hidden","true");document.body.style.overflow="";}
document.getElementById("openLetter").addEventListener("click",openLetter);
document.getElementById("closeLetter").addEventListener("click",closeLetter);
document.getElementById("modalBg").addEventListener("click",closeLetter);
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeLetter();});

// Presente
document.getElementById("gift").addEventListener("click",function(){
  this.classList.add("open");
  document.getElementById("giftResult").hidden=false;
});

// Música local: Só Nós Dois — Tim Bernardes (arquivo musica.m4a)
// O navegador exige um clique da pessoa antes de iniciar o áudio.
const musicToggle=document.getElementById("musicToggle");
const ourSong=document.getElementById("ourSong");
const musicLabel=document.getElementById("musicLabel");
musicToggle.addEventListener("click", async ()=>{
  if(ourSong.paused){
    try{
      await ourSong.play();
      musicLabel.textContent="Pausar nossa música";
      musicToggle.setAttribute("aria-label","Pausar nossa música");
    }catch(error){
      musicLabel.textContent="Toque para tentar novamente";
    }
  }else{
    ourSong.pause();
    musicLabel.textContent="Continuar nossa música";
    musicToggle.setAttribute("aria-label","Continuar nossa música");
  }
});
ourSong.addEventListener("ended",()=>{
  musicLabel.textContent="Tocar nossa música";
});
