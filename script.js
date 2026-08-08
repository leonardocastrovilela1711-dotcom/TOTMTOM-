const start=document.getElementById("start");
const story=document.getElementById("story");
const final=document.getElementById("final");
const scene=document.getElementById("scene");
const bar=document.getElementById("bar");
const open=document.getElementById("open");
const next=document.getElementById("next");
const skip=document.getElementById("skip");
const restart=document.getElementById("restart");
const particles=document.getElementById("particles");

const scenes=[
  `<span><span class="big">☕🥤❤️</span>Stoompay, eu lembro até hoje da caneca de manhã...<br>e das suas lives interativas.</span>`,
  `<span><span class="big">📺😂</span>Lembro dos dias em que eu era feliz na sua live.<br>Era resenha atrás de resenha.</span>`,
  `<span><span class="big">💔🔐</span>Mas aí eu perdi minha conta...<br>e foi aí que eu fiquei perdido.</span>`,
  `<span><span class="big">🔄❤️</span>Mas depois eu retornei para você!<br>E foi como reencontrar uma parte daquela época.</span>`,
  `<span><span class="big">⭐🎟️</span>Ganhei VIP, comecei a fazer lives...<br>e você foi uma das pessoas que me inspirou.</span>`,
  `<span><span class="big">🚀👑</span>E eu sinto que você ainda vai voltar para o PRIME.<br>Você é abençoado, Stoompay!</span>`,
  `<span><span class="big">❤️🐒</span>Eu só queria deixar isso registrado.<br><b>Eu te amo, Stoompay!</b><br><br>— by Lima</span>`
];

let index=0;

function render(){
  scene.innerHTML=scenes[index];
  bar.style.width=((index+1)/scenes.length*100)+"%";
  next.textContent=index===scenes.length-1?"VER A MENSAGEM FINAL ❤️":"CONTINUAR ➜";
}

open.onclick=()=>{
  start.classList.add("hidden");
  story.classList.remove("hidden");
  index=0;
  render();
};

next.onclick=()=>{
  if(index<scenes.length-1){
    index++;
    render();
  }else{
    story.classList.add("hidden");
    final.classList.remove("hidden");
  }
};

skip.onclick=()=>{
  index=scenes.length-1;
  render();
};

restart.onclick=()=>{
  final.classList.add("hidden");
  start.classList.remove("hidden");
};

const emojis=["❤️","🐒","🙈","🙉","🙊","⭐","💜","✨"];
for(let i=0;i<28;i++){
  const p=document.createElement("span");
  p.className="p";
  p.textContent=emojis[i%emojis.length];
  p.style.left=Math.random()*100+"%";
  p.style.setProperty("--d",(7+Math.random()*10)+"s");
  p.style.setProperty("--delay",(-Math.random()*15)+"s");
  p.style.setProperty("--x",(-100+Math.random()*200)+"px");
  p.style.setProperty("--x2",(-140+Math.random()*280)+"px");
  particles.appendChild(p);
}
