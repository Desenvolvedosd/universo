// Personalize o site neste arquivo. Não coloque chaves secretas aqui.
const CONFIG = {
  // Cole o link de incorporação do Spotify da faixa "Portugal", de Kawe e Ananda.
  // No Spotify: Compartilhar > Incorporar > copiar URL do iframe.
  spotifyEmbedUrl: "COLE_AQUI_O_LINK_DE_INCORPORACAO_DO_SPOTIFY"
};

const spotify = document.getElementById("spotifyFrame");
if (CONFIG.spotifyEmbedUrl.startsWith("https://open.spotify.com/embed/")) {
  spotify.src = CONFIG.spotifyEmbedUrl;
} else {
  spotify.src = "https://open.spotify.com/embed/search/Portugal%20Kawe%20Ananda?utm_source=generator";
}

const $ = (id) => document.getElementById(id);
const toast = (message) => {
  $("toast").textContent = message;
  $("toast").classList.add("show");
  setTimeout(() => $("toast").classList.remove("show"), 2400);
};

const observer = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("visible"); observer.unobserve(e.target); }
}), {threshold:.12});
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

// IA: a chave Gemini fica no servidor, em GEMINI_API_KEY, nunca no navegador.
$("generate").addEventListener("click", async () => {
  const button = $("generate");
  const mood = $("mood").value;
  const detail = $("detail").value.trim();
  const output = $("aiOutput");
  button.disabled = true; button.textContent = "Criando com carinho...";
  output.textContent = "Um instante... preparando uma mensagem especial.";
  $("copyMessage").hidden = true;
  try {
    const response = await fetch("/api/romance", {
      method: "POST", headers: {"Content-Type":"application/json"},
      body: JSON.stringify({mood, detail})
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Não foi possível gerar agora.");
    output.textContent = data.message;
    $("copyMessage").hidden = false;
  } catch (error) {
    output.textContent = "A IA ainda não está configurada ou está indisponível. Configure GEMINI_API_KEY no servidor. Enquanto isso, lembre-se: você merece coisas bonitas, Eloysa. ♡";
    toast(error.message);
  } finally { button.disabled = false; button.textContent = "Criar mensagem ✨"; }
});
$("copyMessage").addEventListener("click", async () => {
  await navigator.clipboard.writeText($("aiOutput").textContent);
  toast("Mensagem copiada! ♡");
});

// Jogos leves e sem coleta de dados.
const notes = [
  "Você não precisa fazer tudo perfeitamente para ser incrível.",
  "Que hoje aconteça pelo menos uma coisa que faça seu coração sorrir.",
  "Não esqueça de cuidar de você com o mesmo carinho que oferece ao mundo.",
  "Seu jeito único já é motivo suficiente para ser celebrada.",
  "Respira. Um passo de cada vez também é caminho."
];
$("randomNote").addEventListener("click", () => {
  $("noteResult").textContent = "“" + notes[Math.floor(Math.random()*notes.length)] + "”";
});
$("plantFlower").addEventListener("click", () => {
  const garden = $("garden");
  const flowers = ["🌷","🌸","🌼","🌺","🪻"];
  const flower = document.createElement("span");
  flower.textContent = flowers[Math.floor(Math.random()*flowers.length)];
  garden.appendChild(flower);
  if (garden.children.length > 18) garden.removeChild(garden.firstChild);
});
const quiz = [
  {q:"Qual presente combina com um dia especial?",a:["Um abraço demorado","Uma aventura inesperada","Uma tarde tranquila"],f:"O melhor presente é aquele que faz o momento ter significado. ♡"},
  {q:"O que não pode faltar em um dia bom?",a:["Risadas sinceras","Música boa","Pessoas queridas"],f:"Que nunca faltem essas pequenas felicidades! ✨"},
  {q:"Escolha uma palavra para o futuro:",a:["Leveza","Coragem","Amor"],f:"Que o futuro seja gentil e cheio de possibilidades bonitas. — Lucas"}
];
let quizIndex=0;
function renderQuiz(){
  const item=quiz[quizIndex]; $("quizQuestion").textContent=item.q; $("quizFeedback").textContent="";
  $("quizAnswers").innerHTML="";
  item.a.forEach(answer=>{
    const b=document.createElement("button"); b.textContent=answer;
    b.addEventListener("click",()=>{ $("quizFeedback").textContent=item.f; $("quizAnswers").innerHTML="";
      const next=document.createElement("button"); next.textContent=quizIndex===quiz.length-1?"Finalizar ♡":"Próxima pergunta →";
      next.addEventListener("click",()=>{quizIndex=(quizIndex+1)%quiz.length; if(quizIndex===0){$("quizDialog").close();toast("Quiz concluído. Um carinho para você!");}else renderQuiz();});
      $("quizAnswers").appendChild(next);
    }); $("quizAnswers").appendChild(b);
  });
}
$("startQuiz").addEventListener("click",()=>{quizIndex=0;renderQuiz();$("quizDialog").showModal();});
$("closeQuiz").addEventListener("click",()=>$("quizDialog").close());
$("finalSurprise").addEventListener("click",()=>{$("finalMessage").hidden=false;$("finalSurprise").textContent="Surpresa aberta ♡";});
$("openSurprise").addEventListener("click",()=>{$("surpresa").scrollIntoView({behavior:"smooth"});setTimeout(()=>$("finalMessage").hidden=false,700);});
$("soundToggle").addEventListener("click",()=>toast("A música está no player do Spotify. Dê play por lá. ♫"));

// Cena 3D decorativa com Three.js. Se a biblioteca não carregar, o site continua funcionando.
import("https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js").then(THREE=>{
  const canvas=$("universe"); const scene=new THREE.Scene();
  const camera=new THREE.PerspectiveCamera(55,innerWidth/innerHeight,.1,100); camera.position.z=13;
  const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true});
  renderer.setPixelRatio(Math.min(devicePixelRatio,2)); renderer.setSize(innerWidth,innerHeight);
  const geometry=new THREE.BufferGeometry(); const count=900; const positions=new Float32Array(count*3);
  for(let i=0;i<count;i++){positions[i*3]=(Math.random()-.5)*34;positions[i*3+1]=(Math.random()-.5)*24;positions[i*3+2]=(Math.random()-.5)*20;}
  geometry.setAttribute("position",new THREE.BufferAttribute(positions,3));
  const material=new THREE.PointsMaterial({color:0xf0b4cf,size:.035,transparent:true,opacity:.8});
  const stars=new THREE.Points(geometry,material);scene.add(stars);
  const heartGroup=new THREE.Group();
  const heartShape=new THREE.Shape();heartShape.moveTo(0,.35);heartShape.bezierCurveTo(-.8,1.1,-1.6,.3,0,-1.05);heartShape.bezierCurveTo(1.6,.3,.8,1.1,0,.35);
  const heartGeo=new THREE.ExtrudeGeometry(heartShape,{depth:.22,bevelEnabled:true,bevelSegments:3,steps:1,bevelSize:.08,bevelThickness:.08});
  const heartMat=new THREE.MeshStandardMaterial({color:0xd989b2,metalness:.4,roughness:.3,transparent:true,opacity:.28});
  const heart=new THREE.Mesh(heartGeo,heartMat);heart.scale.set(.85,.85,.85);heartGroup.add(heart);heartGroup.position.set(4,1,-2);scene.add(heartGroup);
  scene.add(new THREE.AmbientLight(0xffffff,1.5));const light=new THREE.PointLight(0xf3a8ce,4,20);light.position.set(3,4,4);scene.add(light);
  let mouseX=0,mouseY=0;addEventListener("pointermove",e=>{mouseX=(e.clientX/innerWidth-.5)*.5;mouseY=(e.clientY/innerHeight-.5)*.3;});
  function animate(){requestAnimationFrame(animate);stars.rotation.y+=.00035;stars.rotation.x+=.0001;heartGroup.rotation.y+=.004;heartGroup.rotation.x=Math.sin(Date.now()*.0005)*.08;camera.position.x+=(mouseX-camera.position.x)*.02;camera.position.y+=(-mouseY-camera.position.y)*.02;camera.lookAt(0,0,0);renderer.render(scene,camera);}
  animate();addEventListener("resize",()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});
}).catch(()=>console.info("Efeito 3D indisponível; conteúdo principal permanece funcional."));

// Interações adicionais da versão especial.
$("openEnvelope").addEventListener("click",()=>{
  $("openEnvelope").classList.toggle("open");
  $("envelopeLetter").hidden=!$("envelopeLetter").hidden;
  $("openEnvelope").setAttribute("aria-expanded",String(!$("envelopeLetter").hidden));
});
$("secretButton").addEventListener("click",()=>{
  $("secretResult").hidden=false;
  $("secretButton").textContent="Segredo revelado ♡";
});
$("eloyMessage").addEventListener("click",async()=>{
  const b=$("eloyMessage"),out=$("eloyResult");
  b.disabled=true;b.textContent="A Eloy está pensando...";
  try{
    const r=await fetch("/api/romance",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({mood:"Romântica e delicada",detail:"Uma frase curta e acolhedora para começar ou iluminar o dia de Eloysa. A assistente se chama Eloy."})});
    const d=await r.json();if(!r.ok)throw new Error(d.error||"Indisponível");
    out.textContent=d.message;
  }catch(e){out.textContent="Oi, Eloysa! Que hoje você encontre um motivo inesperado para sorrir. Você merece leveza, cuidado e coisas bonitas. ♡";}
  finally{b.disabled=false;b.textContent="Eloy, me surpreenda ✨";}
});
