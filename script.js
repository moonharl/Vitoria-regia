const pages={inicio:"Página inicial",empresa:"A empresa",projetos:"Projetos",noticias:"Notícias",contato:"Contato",mapa:"Mapa do site",busca:"Busca no site"};
const views=[...document.querySelectorAll("[data-view]")];
function show(){
  const key=location.hash.slice(1).split("?")[0]||"inicio";
  const current=Object.hasOwn(pages,key)?key:"inicio";
  views.forEach(view=>view.hidden=view.dataset.view!==current);
  document.querySelectorAll("[data-page]").forEach(link=>{
    const active=link.dataset.page===current;
    link.classList.toggle("active",active);
    active?link.setAttribute("aria-current","page"):link.removeAttribute("aria-current");
  });
  document.getElementById("breadcrumb").textContent="Você está em: "+pages[current];
  document.title="Vitória Régia | "+pages[current];
  if(current==="busca") search(new URLSearchParams(location.hash.split("?")[1]||"").get("q")||"");
}
function normalize(s){return s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()}
function search(q){
  const matches=views.filter(v=>v.dataset.view!=="busca"&&v.dataset.view!=="mapa"&&normalize(v.textContent).includes(normalize(q))&&q.trim());
  document.getElementById("result-summary").textContent=q?matches.length+" resultado(s) para “"+q+"”.":"Digite um termo para pesquisar.";
  document.getElementById("q").value=q;
  const results=document.getElementById("results");results.replaceChildren();
  for(const view of matches){const li=document.createElement("li"),a=document.createElement("a");a.href="#"+view.dataset.view;a.textContent=pages[view.dataset.view];li.append(a);results.append(li)}
}
document.getElementById("search-form").addEventListener("submit",e=>{e.preventDefault();const q=document.getElementById("q").value.trim();if(q){location.hash="busca?q="+encodeURIComponent(q);show()}});
window.addEventListener("hashchange",show);show();
