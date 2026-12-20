/* RGV Auto Group concept site — shared script */
const IMG = id => `https://images.unsplash.com/photo-${id}?w=1000&q=72`;

const cars = [
  {id:"506253", y:2022, make:"Honda", model:"Civic", trim:"Sport sedan, 2.0L automatic", body:"sedan", miles:158300, price:null, lot:"pharr",
   vin:"2HGFE2F56NH506253", engine:"4-cyl i-VTEC, 2.0L", drive:"FWD", trans:"Automatic", mpg:"31 city / 40 hwy", doors:4, real:true,
   equip:["Backup camera","Adaptive cruise control","Lane departure warning","Collision mitigation","Bluetooth","HondaLink","Push button start","Keyless entry","LED headlamps","Alloy wheels","Hill start assist","Tilt & telescoping wheel"]},
  {id:"S1001", y:2019, make:"Toyota", model:"Camry", trim:"SE, 2.5L automatic", body:"sedan", miles:84200, price:17900, lot:"mcallen", img:"1621007947382-bb3c3994e3fb",
   engine:"4-cyl, 2.5L", drive:"FWD", trans:"Automatic", mpg:"29 city / 41 hwy", doors:4, equip:["Backup camera","Apple CarPlay","Lane departure alert","Adaptive cruise control","Alloy wheels"]},
  {id:"S1002", y:2018, make:"Toyota", model:"Tacoma", trim:"TRD Off-Road, 3.5L V6", body:"truck", miles:96500, price:26900, lot:"sanjuan", img:"1606664515524-ed2f786a0bd6",
   engine:"V6, 3.5L", drive:"4WD", trans:"Automatic", mpg:"18 city / 22 hwy", doors:4, equip:["4WD","Tow package","Backup camera","Bed liner","Crawl control"]},
  {id:"S1003", y:2021, make:"Toyota", model:"Corolla", trim:"SE, 2.0L automatic", body:"sedan", miles:48700, price:16400, lot:"pharr", img:"1619682817481-e994891cd1f5",
   engine:"4-cyl, 2.0L", drive:"FWD", trans:"CVT", mpg:"31 city / 38 hwy", doors:4, equip:["Backup camera","Apple CarPlay","Android Auto","Toyota Safety Sense","Sport seats"]},
  {id:"S1004", y:2018, make:"Ford", model:"Mustang", trim:"GT, 5.0L V8", body:"coupe", miles:71300, price:23900, lot:"mcallen", img:"1494976388531-d1058494cdd8",
   engine:"V8, 5.0L", drive:"RWD", trans:"Automatic", mpg:"16 city / 25 hwy", doors:2, equip:["SYNC 3","Backup camera","Selectable drive modes","Performance package","Dual exhaust"]},
  {id:"S1005", y:2019, make:"Ford", model:"Mustang", trim:"EcoBoost Premium", body:"coupe", miles:58200, price:19900, lot:"sanjuan", img:"1606016159991-dfe4f2746ad5",
   engine:"4-cyl turbo, 2.3L", drive:"RWD", trans:"Automatic", mpg:"21 city / 31 hwy", doors:2, equip:["Leather seats","SYNC 3","Backup camera","Heated seats","Keyless entry"]}
];
const lots = {
  pharr:  {name:"Pharr",   addr:"807 W U.S. Hwy 83, Pharr, TX 78577",          phone:"(956) 322-7403", tel:"+19563227403", q:"807+W+US+Hwy+83,+Pharr,+TX+78577"},
  sanjuan:{name:"San Juan",addr:"1003 N Raul Longoria Rd, San Juan, TX 78589", phone:"(956) 683-5418", tel:"+19566835418", q:"1003+N+Raul+Longoria+Rd,+San+Juan,+TX+78589"},
  mcallen:{name:"McAllen", addr:"3101 S 23rd St, McAllen, TX 78501",           phone:"(956) 450-0460", tel:"+19564500460", q:"3101+S+23rd+St,+McAllen,+TX+78501"}
};

/* Spanish strings for static text (English comes from the page itself) */
const ES = {
  ribbon:'Concepto de sitio web por LC Digital Studios. Los vehículos marcados "Ejemplo" son de demostración.',
  navHome:"Inicio",navCars:"Inventario",navFinance:"Financiamiento",navContact:"Ubicaciones y contacto",menu:"Menú",
  h1a:"Tu próxima nave",h1b:"está en la 83",
  heroLede:"Tres lotes en el Valle y una sola solicitud rápida. Buen crédito, mal crédito o tu primer carro, te encontramos uno que entre en tu presupuesto.",
  c1:"Primer carro",c2:"Reconstruyendo crédito",c3:"Sin historial de crédito",c4:"We speak English",
  ctaShop:"Ver inventario",ctaApply:"Pre-aprobarme",
  t1:"Ver inventario",t1s:"Todos los carros, los tres lotes",t2:"Financiamiento",t2s:"Todo tipo de crédito",t3:"Prueba de manejo",t3s:"Llama, manda texto o agenda en línea",t4:"Ubicaciones",
  qs:"Búsqueda rápida",sBody:"Tipo",sMake:"Marca",sLot:"Lote",any:"Cualquiera",anyLot:"Todos los lotes",sedan:"Sedán",coupe:"Cupé",truck:"Troca",sGo:"Buscar carros",
  featTitle:"Recién llegados",featSub:"Algunos de los carros en nuestros lotes esta semana.",seeAll:"Ver todo el inventario",
  invTitle:"Inventario",invSub:"Millaje, VIN y lote en cada carro. Llama o manda texto para apartarlo para una prueba de manejo.",
  fTitle:"Filtrar",fKey:"Buscar",fKeyPh:"Marca, modelo o VIN",fPrice:"Precio máximo",fMiles:"Millaje máximo",fReset:"Quitar filtros",sortLbl:"Ordenar",
  so1:"Más recientes",so2:"Precio: menor a mayor",so3:"Precio: mayor a menor",so4:"Menos millas",
  finTitle:"Financiamiento para todo tipo de crédito",finSub:"Trabajamos con varios prestamistas, así que un puntaje bajo o no tener historial no es un no. La solicitud toma unos cinco minutos y no te compromete a nada.",finCta:"Empezar mi solicitud",
  st1t:"Aplica en línea o en el lote",st1p:"Cuéntanos de tu trabajo, tus ingresos y tu enganche.",
  st2t:"Recibe tu aprobación",st2p:"Mandamos tu solicitud a nuestros prestamistas y te llamamos con opciones, normalmente el mismo día.",
  st3t:"Escoge tu carro y llévatelo",st3p:"Elige un carro que entre en tu aprobación, firma y vete con tus llaves.",
  lotTitle:"Tres lotes en el Valle",lotSub:"Escoge el más cercano. Podemos llevar cualquier carro al lote que te convenga.",dir:"Cómo llegar",lotsAll:"Ver mapa y horarios",
  monSat:"Lunes a sábado",sun:"Domingo",closed:"Cerrado",
  revTitle:"Aquí van las reseñas de Google",revSub:"En el sitio final, aquí aparecen sus reseñas reales de Google de los tres lotes y se actualizan solas.",
  conTitle:"Pregunta por un carro",conSub:"Llamar es lo más rápido y también puedes mandar texto. Déjanos un mensaje y te contestamos en horario de trabajo.",emailNote:"nuevo correo de negocio",
  fName:"Nombre",fPhone:"Teléfono",fAbout:"Pregunto por",fGeneral:"Financiamiento o una pregunta general",fMsg:"Mensaje",
  consent:"Mándenme textos sobre mi consulta. Pueden aplicar tarifas de mensajes y datos. Responde STOP para cancelar.",
  fSend:"Enviar mensaje",fSent:"Mensaje enviado. Te llamamos o mandamos texto en horario de trabajo.",madeBy:"Sitio web por LC Digital Studios",
  pFinTitle:"Financiamiento",pFinSub:"Una solicitud, varios prestamistas, respuesta normalmente el mismo día.",
  pConTitle:"Ubicaciones y contacto",pConSub:"Tres lotes en Pharr, San Juan y McAllen. Llama, manda texto o pásate.",
  pInvSub:"Todos los carros de nuestros tres lotes en un solo lugar.",
  aTitle:"Solicitud de crédito",aIntro:"Llénala en unos cinco minutos. Solo la usamos para buscarte financiamiento.",
  aYou:"Tus datos",aFirst:"Nombre",aLast:"Apellido",aEmail:"Correo",aZip:"Código postal",
  aWork:"Trabajo e ingresos",aEmp:"Empleador",aTime:"Tiempo en el trabajo",aIncome:"Ingreso mensual",aDown:"Enganche",
  aCar:"El carro",aWant:"Carro que te interesa",aAny:"Todavía no sé",aCredit:"¿Cómo describirías tu crédito?",
  cr1:"Bueno",cr2:"Regular",cr3:"Reconstruyendo",cr4:"Sin historial",
  aSecure:"En el sitio final, los datos sensibles como tu número de Seguro Social se piden en el formulario seguro del prestamista, no aquí.",
  aSend:"Enviar solicitud",aSent:"Solicitud enviada. Te llamamos con tus opciones, normalmente el mismo día.",
  back:"Volver al inventario",sampleTag:"Vehículo de ejemplo",holdCta:"Apartar para prueba de manejo",callCta:"Llamar al lote",applyCta:"Pre-aprobarme para este carro",
  specsT:"Especificaciones",equipT:"Equipo",calcT:"Calculadora de pagos",cPrice:"Precio del vehículo",cDown:"Enganche",cTerm:"Plazo",cApr:"Tasa (APR %)",
  cMonths:"meses",cEst:"Pago mensual estimado",
  cFine:"Solo es un estimado. No incluye impuestos, título, registro ni seguro. El pago real depende de tu aprobación.",
  nfT:"No encontramos ese carro",nfP:"Puede que ya se haya vendido. Mira lo que tenemos ahorita.",
  dt1:"Millaje",dt2:"Motor",dt3:"Tracción",dt4:"Transmisión",dt5:"Rendimiento",dt6:"Puertas",dt7:"Lote",dt8:"Número de stock"
};
const L = {
  en:{call:"Call for price",soonT:"Photos coming soon",soonP:"Every car gets a full photo set before it's listed.",sample:"Sample",mi:"mi",ask:"Ask about it",details:"Details",
      count:n=>`${n} ${n===1?"car":"cars"} available`,none:"No cars match those filters right now. Try widening your search, or call and we'll check what's coming in.",anyPrice:"Any",anyMiles:"Any"},
  es:{call:"Llama por precio",soonT:"Fotos muy pronto",soonP:"Cada carro recibe sus fotos antes de publicarse.",sample:"Ejemplo",mi:"mi",ask:"Preguntar",details:"Detalles",
      count:n=>`${n} ${n===1?"carro disponible":"carros disponibles"}`,none:"Ningún carro coincide con esos filtros ahorita. Amplía tu búsqueda o llámanos y revisamos lo que viene en camino.",anyPrice:"Cualquiera",anyMiles:"Cualquiera"}
};

let lang = "en";
const EN = {};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const money = n => "$" + Math.round(n).toLocaleString();

function textOf(el){ return el.firstChild && el.firstChild.nodeType===3 && el.children.length ? el.firstChild.textContent : el.textContent; }
function setText(el,str){ if(el.firstChild && el.firstChild.nodeType===3 && el.children.length) el.firstChild.textContent=str; else el.textContent=str; }

$$("[data-i18n]").forEach(el=>{ EN[el.dataset.i18n]=textOf(el); });
$$("[data-i18n-ph]").forEach(el=>{ EN[el.dataset.i18nPh]=el.placeholder; });

function setLang(next){
  lang = next; document.documentElement.lang = next;
  $$("[data-i18n]").forEach(el=>setText(el,(next==="es"&&ES[el.dataset.i18n])||EN[el.dataset.i18n]));
  $$("[data-i18n-ph]").forEach(el=>el.placeholder=(next==="es"&&ES[el.dataset.i18nPh])||EN[el.dataset.i18nPh]);
  $$(".lang button").forEach(b=>b.setAttribute("aria-pressed", b.dataset.lang===next));
  try{ localStorage.setItem("rgv-lang", next); }catch(e){}
  pageRender();
}

/* ---------- shared card ---------- */
function card(c){
  const s = L[lang];
  return `<article class="car">
    <a class="pic${c.img?"":" nophoto"}" href="vehicle.html?id=${c.id}" aria-label="${c.y} ${c.make} ${c.model}">
      ${c.img?`<img src="${IMG(c.img)}" alt="${c.y} ${c.make} ${c.model}" loading="lazy">`:`<div><b>${s.soonT}</b>${s.soonP}</div>`}
      <span class="price">${c.price?money(c.price):s.call}</span>
      ${c.real?"":`<span class="sample">${s.sample}</span>`}
    </a>
    <div class="body">
      <h3>${c.y} ${c.make} ${c.model}</h3>
      <p class="trim">${c.trim}</p>
      <ul class="specs"><li>${c.miles.toLocaleString()} ${s.mi}</li><li>${lots[c.lot].name}</li>${c.vin?`<li class="vin">VIN ${c.vin}</li>`:""}</ul>
      <div class="actions">
        <a class="btn btn-blue" href="vehicle.html?id=${c.id}">${s.details}</a>
        <a class="btn btn-line dk" href="contact.html?car=${c.id}#ask">${s.ask}</a>
      </div>
    </div>
  </article>`;
}

/* ---------- page renderers ---------- */
const params = new URLSearchParams(location.search);
const renderers = [];

// Home: featured
if ($("#featured")) renderers.push(()=>{ $("#featured").innerHTML = cars.slice(0,3).map(card).join(""); });

// Home quick search → inventory page
if ($("#quickSearch")) $("#quickSearch").addEventListener("submit", e=>{
  e.preventDefault();
  const q = new URLSearchParams();
  ["body","make","lot"].forEach(k=>{ const v=e.target.elements[k].value; if(v) q.set(k,v); });
  location.href = "inventory.html" + (q.toString()?"?"+q:"");
});

// Inventory
if ($("#grid")) {
  const f = $("#filters");
  ["body","make","lot"].forEach(k=>{ if(params.get(k)) f.elements[k].value = params.get(k); });
  const maxP = Math.ceil(Math.max(...cars.map(c=>c.price||0))/1000)*1000;
  f.elements.price.max = maxP; f.elements.price.value = maxP;
  const maxM = Math.ceil(Math.max(...cars.map(c=>c.miles))/10000)*10000;
  f.elements.miles.max = maxM; f.elements.miles.value = maxM;
  f.addEventListener("input", ()=>pageRender());
  f.addEventListener("reset", ()=>setTimeout(()=>{ f.elements.price.value=maxP; f.elements.miles.value=maxM; history.replaceState(null,"","inventory.html"); pageRender(); }));
  $("#sort").addEventListener("change", ()=>pageRender());
  renderers.push(()=>{
    const s=L[lang], el=f.elements;
    const key=el.q.value.trim().toLowerCase();
    const price=+el.price.value, miles=+el.miles.value;
    $("#priceOut").textContent = price>=+el.price.max ? s.anyPrice : money(price);
    $("#milesOut").textContent = miles>=+el.miles.max ? s.anyMiles : miles.toLocaleString();
    let list = cars.filter(c=>
      (!el.body.value||c.body===el.body.value) && (!el.make.value||c.make===el.make.value) && (!el.lot.value||c.lot===el.lot.value) &&
      (!key || `${c.y} ${c.make} ${c.model} ${c.trim} ${c.vin||""}`.toLowerCase().includes(key)) &&
      (price>=+el.price.max || (c.price && c.price<=price)) && c.miles<=miles);
    const sort=$("#sort").value;
    if(sort==="plh") list.sort((a,b)=>(a.price||9e9)-(b.price||9e9));
    if(sort==="phl") list.sort((a,b)=>(b.price||0)-(a.price||0));
    if(sort==="miles") list.sort((a,b)=>a.miles-b.miles);
    $("#count").textContent = s.count(list.length);
    $("#grid").innerHTML = list.length ? list.map(card).join("") : `<div class="empty">${s.none}</div>`;
  });
}

// Vehicle detail
if ($("#vdp")) {
  const c = cars.find(x=>x.id===params.get("id"));
  if (!c) { $("#vdp").hidden = true; $("#notfound").hidden = false; }
  else {
    document.title = `${c.y} ${c.make} ${c.model} for sale in ${lots[c.lot].name}, TX | RGV Auto Group`;
    $("#vTitle").textContent = `${c.y} ${c.make} ${c.model}`;
    $("#crumbCar").textContent = `${c.y} ${c.make} ${c.model}`;
    $("#vTrim").textContent = c.trim;
    $("#vCall").href = "tel:" + lots[c.lot].tel;
    $("#vHold").href = `contact.html?car=${c.id}#ask`;
    $("#vApply").href = `financing.html?car=${c.id}#apply`;
    const ph = $("#vPhoto");
    if (c.img) { ph.classList.remove("nophoto"); } if (c.img) ph.innerHTML = `<img src="${IMG(c.img).replace("w=1000","w=1600")}" alt="${c.y} ${c.make} ${c.model}">`;
    if (c.equip) $("#vEquip").innerHTML = c.equip.map(e=>`<li>${e}</li>`).join("");
    const cp = $("#calc").elements;
    cp.price.value = c.price || "";
    ["price","down","term","apr"].forEach(k=>cp[k].addEventListener("input", calc));
    function calc(){
      const P=Math.max(0,(+cp.price.value||0)-(+cp.down.value||0)), n=+cp.term.value, r=(+cp.apr.value||0)/1200;
      const m = P<=0 ? 0 : r ? P*r/(1-Math.pow(1+r,-n)) : P/n;
      $("#calcOut").textContent = P>0 ? money(m) : "—";
    }
    renderers.push(()=>{
      const s=L[lang];
      $("#vPrice").textContent = c.price ? money(c.price) : s.call;
      if(!c.img) ph.innerHTML = `<div><b>${s.soonT}</b>${s.soonP}</div>`;
      $("#vSample").hidden = !!c.real;
      $("#vSpecs").innerHTML = [
        ["dt1",c.miles.toLocaleString()+" mi"],["dt2",c.engine],["dt3",c.drive],["dt4",c.trans],["dt5",c.mpg],["dt6",c.doors],["dt7",lots[c.lot].name],["dt8",c.id]
      ].map(([k,v])=>`<div><dt>${(lang==="es"&&ES[k])||EN[k]}</dt><dd>${v}</dd></div>`).join("") + (c.vin?`<div style="grid-column:1/-1"><dt>VIN</dt><dd>${c.vin}</dd></div>`:"");
      calc();
    });
  }
}

// Car pickers (contact + application)
$$("select[data-cars]").forEach(sel=>{
  cars.forEach(c=>{ const o=document.createElement("option"); o.value=c.id; o.textContent=`${c.y} ${c.make} ${c.model} (${lots[c.lot].name})`; sel.append(o); });
  if (params.get("car")) sel.value = params.get("car");
});

// Lot cards + map
$$(".lot[data-lot]").forEach(cardEl=>cardEl.addEventListener("click", e=>{
  if (e.target.closest("a") || !$("#mapFrame")) return;
  $$(".lot[data-lot]").forEach(x=>{ x.classList.toggle("active", x===cardEl); const p=x.querySelector(".pick"); if(p) p.setAttribute("aria-pressed", x===cardEl); });
  $("#mapFrame").src = `https://www.google.com/maps?q=${lots[cardEl.dataset.lot].q}&output=embed`;
}));

// Forms that just confirm (concept only)
$$("form[data-confirm]").forEach(f=>f.addEventListener("submit", e=>{
  e.preventDefault(); f.querySelector(".sent").style.display="block"; f.querySelector("[type=submit]").disabled=true;
}));

// Header
$$(".lang button").forEach(b=>b.onclick=()=>setLang(b.dataset.lang));
const mt=$(".menu-toggle"), mn=$("#mainnav");
mt.onclick=()=>{ const open=mn.classList.toggle("open"); mt.setAttribute("aria-expanded", open); };

function pageRender(){ renderers.forEach(fn=>fn()); }
let saved="en"; try{ saved=localStorage.getItem("rgv-lang")||"en"; }catch(e){}
setLang(saved);
