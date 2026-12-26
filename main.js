const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const liga=(a,t)=>{a.href="https://wa.me/5514998923720?text="+encodeURIComponent(t);a.target="_blank";a.rel="noopener"},OLA="Olá! Vi o site da Veloce Fitness e quero treinar aí. Como funciona?";
$$("[data-wa]").forEach(a=>liga(a,OLA));$("[data-year]").textContent=new Date().getFullYear();
// menu
const nav=$(".nav"),bg=$(".nav__burger"),abre=v=>{nav.classList.toggle("ab",v);bg.setAttribute("aria-expanded",v);bg.setAttribute("aria-label",v?"Fechar menu":"Abrir menu")};
bg.onclick=()=>abre(!nav.classList.contains("ab"));$$(".nav__mobile a").forEach(a=>a.onclick=()=>abre(false));addEventListener("keydown",e=>e.key=="Escape"&&abre(false));
const rola=()=>{const t=$(".topo").offsetHeight;nav.classList.toggle("on",scrollY>t*.7);$(".wa").classList.toggle("off",scrollY<t*.8)};addEventListener("scroll",rola,{passive:true});rola();
// entradas
const io=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.2,rootMargin:"0px 0px -6% 0px"});$$("[data-v],[data-p]").forEach(e=>io.observe(e));
// horário de Avaré
const M=[[6,10],[14,21.5]],hh=t=>`${Math.floor(t)}h${t%1?"30":""}`;
const hora=()=>{const q=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Sao_Paulo",weekday:"short",hour:"numeric",minute:"numeric",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value])),d=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(q.weekday),t=+q.hour+q.minute/60;
const util=d>0&&d<6,j=util&&M.find(([a,z])=>t>=a&&t<z),px=util&&M.find(([a])=>t<a),est=d==6?"Hoje é sábado":j?"Aberta agora":"Fechada agora",s=d==6?"Confirme o horário no WhatsApp":j?`Até as ${hh(j[1])}`:px?`Abre hoje às ${hh(px[0])}`:d==5?"Abre segunda às 6h":"Abre amanhã às 6h";
document.body.classList.toggle("aberta",!!j);$("[data-est]").textContent=est;$("[data-status]").textContent=s;$("[data-status2]").textContent=est+", "+s[0].toLowerCase()+s.slice(1);
$$(".dias li").forEach(l=>l.classList.toggle("hoje",l.dataset.d.split(",").includes(""+d)));
const x=Math.max(0,Math.min(100,(t-5)/18*100)),ag=$("[data-agulha]");if($(".regua").classList.contains("in"))ag.style.left=x+"%";ag.classList.toggle("esq",x>60);$("[data-hora]").textContent=`Agora, ${+q.hour}h${q.minute.padStart(2,"0")}`};
hora();setInterval(hora,20000);new MutationObserver(hora).observe($(".regua"),{attributes:true,attributeFilter:["class"]});if(matchMedia("(prefers-reduced-motion:reduce)").matches){$(".regua").classList.add("in");hora()}
/* o que tem: os itens entram uma vez */
;(()=>{const s=document.querySelector(".oq"),g=s&&s.querySelector(".oq__g");if(!g||!("IntersectionObserver" in window))return;s.classList.add("esp");const o=new IntersectionObserver(([e])=>{if(e.isIntersecting){o.disconnect();s.classList.remove("esp")}},{threshold:.12});o.observe(g)})();
