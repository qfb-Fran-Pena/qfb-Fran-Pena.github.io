// ---- Plotly-safe guard: if the CDN is blocked/slow, charts no-op instead of
//      throwing and halting the rest of the page script (quizzes, sliders). ----
window.PLOT = function(el,data,layout,config){
  try{ if(window.Plotly){ Plotly.react(el,data,layout,config); }
       else { var n=document.getElementById(el); if(n&&!n.dataset.ph){n.dataset.ph=1;
         n.style.cssText='display:flex;align-items:center;justify-content:center;color:#8a93a8;font-size:13px';
         n.textContent='(gráfico interactivo — requiere conexión)'; } }
  }catch(e){ /* swallow */ }
};

// ---- mobile sidebar ----
function toggleMenu(){document.querySelector('.sidebar').classList.toggle('open');}

// ---- highlight active sidebar link ----
document.addEventListener('DOMContentLoaded',()=>{
  const here=location.pathname.split('/').pop()||'index.html';
  document.querySelectorAll('.nav-sec a').forEach(a=>{
    if(a.getAttribute('href')===here)a.classList.add('active');
  });
  buildTOC(); spy();
});

// ---- build right TOC from h2/h3 ----
function buildTOC(){
  const toc=document.getElementById('toc'); if(!toc)return;
  const heads=document.querySelectorAll('.content h2, .content h3');
  if(!heads.length){toc.style.display='none';return;}
  let html='<h5>En esta página</h5>';
  heads.forEach(h=>{
    if(!h.id)h.id=h.textContent.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
    const sub=h.tagName==='H3'?' sub':'';
    html+=`<a class="tlink${sub}" href="#${h.id}">${h.textContent}</a>`;
  });
  toc.innerHTML=html;
}
// ---- scroll spy ----
function spy(){
  const links=[...document.querySelectorAll('.toc a.tlink')];
  if(!links.length)return;
  const heads=links.map(l=>document.getElementById(l.getAttribute('href').slice(1)));
  const obs=new IntersectionObserver(es=>{
    es.forEach(e=>{if(e.isIntersecting){
      links.forEach(l=>l.classList.remove('active'));
      const i=heads.indexOf(e.target);
      if(i>=0)links[i].classList.add('active');
    }});
  },{rootMargin:'-10% 0px -75% 0px'});
  heads.forEach(h=>h&&obs.observe(h));
}

// ---- quiz ----
function quiz(el,correctIdx,fb){
  const opts=el.querySelectorAll('.opt');
  opts.forEach((o,i)=>o.onclick=()=>{
    opts.forEach(x=>{x.classList.remove('correct','wrong');x.disabled=false;});
    if(i===correctIdx){o.classList.add('correct');}
    else{o.classList.add('wrong');opts[correctIdx].classList.add('correct');}
    const f=el.querySelector('.fb'); if(f){f.textContent=fb;f.classList.add('show');}
  });
}

// ---- 2x2 disproportionality math (shared by challenge pages) ----
function disproportionality(a,b,c,d){
  const ror=(a*d)/(b*c);
  // ROR 95% CI (Woolf)
  const se=Math.sqrt(1/a+1/b+1/c+1/d);
  const lnror=Math.log(ror);
  const rorLo=Math.exp(lnror-1.96*se), rorHi=Math.exp(lnror+1.96*se);
  // PRR
  const prr=(a/(a+b))/(c/(c+d));
  // chi-square (Yates)
  const N=a+b+c+d;
  const chi=N*Math.pow(Math.abs(a*d-b*c)-N/2,2)/((a+b)*(c+d)*(a+c)*(b+d));
  // IC (information component, simple)
  const ic=Math.log2((a*N)/((a+b)*(a+c)));
  return {ror,rorLo,rorHi,prr,chi,ic};
}
function signalFlag(m){ // EMA-like combined criterion
  return (m.a>=3 && m.prr>=2 && m.chi>=4);
}
