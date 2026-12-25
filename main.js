const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const liga=(a,t)=>{a.href="https://wa.me/5514998923720?text="+encodeURIComponent(t);a.target="_blank";a.rel="noopener"},OLA="Olá! Vi o site da Veloce Fitness e quero treinar aí. Como funciona?";
$$("[data-wa],[data-envia]").forEach(a=>liga(a,OLA));$("[data-year]").textContent=new Date().getFullYear();
// menu
const nav=$(".nav"),bg=$(".nav__burger"),abre=v=>{nav.classList.toggle("ab",v);bg.setAttribute("aria-expanded",v);bg.setAttribute("aria-label",v?"Fechar menu":"Abrir menu")};
bg.onclick=()=>abre(!nav.classList.contains("ab"));$$(".nav__mobile a").forEach(a=>a.onclick=()=>abre(false));addEventListener("keydown",e=>e.key=="Escape"&&abre(false));
const rola=()=>{const t=$(".topo").offsetHeight;nav.classList.toggle("on",scrollY>t*.7);$(".wa").classList.toggle("off",scrollY<t*.8)};addEventListener("scroll",rola,{passive:true});rola();
// entradas
const io=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.2,rootMargin:"0px 0px -6% 0px"});$$("[data-v],[data-p]").forEach(e=>io.observe(e));
// acelerador: cada marca do painel tem ângulo e alcance próprios, porque o arco da logo não é centrado no eixo do ponteiro
const G=[[-184,1.09],[-172.7,1.07],[-138.9,.9],[-101.5,.82],[-64.5,.86],[-31.7,.99],[-6,1.15]],NV=[
["O ponteiro está parado. Segure o pedal."],
["Só quero conhecer a academia.","só quero conhecer a academia"],["Nunca treinei e quero começar com calma.","nunca treinei e quero começar com calma"],["Estou voltando a treinar.","estou voltando a treinar"],
["Quero treinar três vezes por semana.","quero treinar três vezes por semana"],["Quero treinar de segunda a sexta.","quero treinar de segunda a sexta"],["Quero começar o quanto antes.","quero começar o quanto antes"]];
const pd=$(".pedal"),pt=$(".mostra .ponta"),sg=$$(".mostra .sg");let p=0,alvo=0,pisa=false,t0=0,ini=0,ult=0,raf=0,dito=0;
const pinta=(tr=0)=>{const i=Math.min(5,Math.floor(p)),f=p-i,a=G[i][0]+(G[i+1][0]-G[i][0])*f+tr,s=G[i][1]+(G[i+1][1]-G[i][1])*f;pt.style.transform=`translate(851px,675px) rotate(${a}deg) scaleX(${s})`;sg.forEach((x,k)=>x.classList.toggle("on",p>k+.55))};
const diz=n=>{if(n==dito)return;dito=n;$("[data-fala]").textContent=NV[n][0];liga($("[data-envia]"),n?`Olá! Pisei no acelerador no site da Veloce Fitness e parei aqui: ${NV[n][1]}. Como funciona?`:OLA)};
const anda=t=>{const d=Math.min(.05,(t-ult)/1000);ult=t;if(pisa){p=Math.min(6,p+d*2.1);pinta(p==6?Math.sin(t/28)*.9:0);diz(Math.max(ini<6?ini:1,1,Math.round(p)));raf=requestAnimationFrame(anda)}else{const q=alvo-p;if(Math.abs(q)<.004){p=alvo;pinta();raf=0;return}p+=q*Math.min(1,d*9);pinta();raf=requestAnimationFrame(anda)}};
const roda=()=>{if(!raf){ult=performance.now();raf=requestAnimationFrame(anda)}},vai=n=>{alvo=n;diz(n);roda()};
const aperta=()=>{if(pisa)return;ini=alvo>=6?0:alvo;if(alvo>=6){p=0;pinta()}pisa=true;t0=performance.now();pd.classList.add("pisa");roda()};
const solta=()=>{if(!pisa)return;pisa=false;pd.classList.remove("pisa");vai(performance.now()-t0<240?Math.min(6,ini+1):Math.max(1,Math.round(p)))};
pd.addEventListener("pointerdown",e=>{if(e.button)return;pd.setPointerCapture(e.pointerId);aperta()});
pd.addEventListener("pointerup",solta);
// o dedo virou rolagem: volta para onde estava
pd.addEventListener("pointercancel",()=>{if(!pisa)return;pisa=false;pd.classList.remove("pisa");vai(ini)});
pd.addEventListener("contextmenu",e=>e.preventDefault());
pd.addEventListener("keydown",e=>{if(e.key==" "||e.key=="Enter"){e.preventDefault();e.repeat||aperta()}});pd.addEventListener("keyup",e=>(e.key==" "||e.key=="Enter")&&solta());pd.addEventListener("blur",solta);
pd.addEventListener("click",e=>{if(!e.detail&&!pisa)vai(alvo>=6?1:alvo+1)}); // leitor de tela
sg.forEach(x=>x.addEventListener("click",()=>vai(+x.dataset.n)));
// horário de Avaré
const M=[[6,10],[14,21.5]],hh=t=>`${Math.floor(t)}h${t%1?"30":""}`;
const hora=()=>{const q=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Sao_Paulo",weekday:"short",hour:"numeric",minute:"numeric",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value])),d=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(q.weekday),t=+q.hour+q.minute/60;
const util=d>0&&d<6,j=util&&M.find(([a,z])=>t>=a&&t<z),px=util&&M.find(([a])=>t<a),est=d==6?"Hoje é sábado":j?"Aberta agora":"Fechada agora",s=d==6?"Confirme o horário no WhatsApp":j?`Até as ${hh(j[1])}`:px?`Abre hoje às ${hh(px[0])}`:d==5?"Abre segunda às 6h":"Abre amanhã às 6h";
document.body.classList.toggle("aberta",!!j);$("[data-est]").textContent=est;$("[data-status]").textContent=s;$("[data-status2]").textContent=est+", "+s[0].toLowerCase()+s.slice(1);
$$(".dias li").forEach(l=>l.classList.toggle("hoje",l.dataset.d.split(",").includes(""+d)));
const x=Math.max(0,Math.min(100,(t-5)/18*100)),ag=$("[data-agulha]");if($(".regua").classList.contains("in"))ag.style.left=x+"%";ag.classList.toggle("esq",x>60);$("[data-hora]").textContent=`Agora, ${+q.hour}h${q.minute.padStart(2,"0")}`};
hora();setInterval(hora,20000);new MutationObserver(hora).observe($(".regua"),{attributes:true,attributeFilter:["class"]});if(matchMedia("(prefers-reduced-motion:reduce)").matches){$(".regua").classList.add("in");hora()}
