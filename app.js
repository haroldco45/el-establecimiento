// El Establecimiento · Vibras Positivas HM
const REPO = 'haroldco45/el-establecimiento';
const RAW = `https://raw.githubusercontent.com/${REPO}/main/`;
const TZ = 'America/Bogota';
let LANG = (localStorage.getItem('lang') || 'es');

const T = {
es:{refresh:'Actualizar',kicker:'Análisis · Colombia · Explicado',heroT:'de lo que pasa en Colombia se entiende mejor si sabes qué es el establecimiento',heroP:'Qué es, quiénes lo forman, cómo funciona y qué dicen los datos. Con las dos miradas, para que usted saque sus propias conclusiones.',
t1:'1 · ¿Qué es?',t2:'2 · La realidad de Colombia',t3:'3 · Las dos miradas',t4:'Hoy',t5:'Fuentes',
s1k:'Casilla 1',s1h:'¿Qué es el establecimiento?',s1p:'Es el conjunto de grupos que han acumulado poder político, económico e institucional durante décadas y que conservan su influencia sin importar quién gane la Presidencia. No es una oficina ni un partido: es una red de posiciones desde las que se abren o se cierran puertas.',
ph1:'Capitolio Nacional, Bogotá: aquí se negocian las leyes y los apoyos políticos',s1q:'¿Quiénes suelen señalarse como parte de él?',
s1n:'Ojo: no toda persona de estos sectores es "el establecimiento". Lo que cuenta es la posición que ocupa dentro de la estructura de poder y su capacidad de condicionar decisiones.',
s1m:'La mesa: tóquela y vea qué pasa',s1mp:'Imagine una mesa donde por años se sientan los mismos a decidir quién recibe respaldo, contratos y cargos. Pulse "Cambiar las reglas" para ver quiénes pierden su silla.',mesaBtn:'Cambiar las reglas',mesaBtn2:'Volver a como estaba',tbl:'Puestos · Contratos · Respaldo político',tbl2:'Reglas nuevas: concurso, licitación y austeridad',
s1c:'Cómo funciona, paso a paso',ph2:'Casa de Nariño: ganar la Presidencia no es lo mismo que gobernar',s1w:'Una palabra que usan todos',
s1wp:'El término no es de un solo bando. Gustavo Petro llegó en 2022 presentándose como ruptura con el establecimiento tradicional, y hoy seguidores del presidente Abelardo de la Espriella usan la misma palabra para explicar la resistencia a su gobierno. Por eso vale la pena mirar los datos, no solo el discurso.',
s2k:'Casilla 2',s2h:'La realidad de Colombia en cifras',s2p:'Lo que dicen estudios y entidades oficiales sobre la concentración del poder, la tierra, los contratos y la corrupción.',ph3:'El campo: donde la concentración de la tierra se ve más clara',s2t:'El momento actual (2026)',s2tp:'Cómo se está jugando hoy la pelea entre el Gobierno, el Congreso y los grupos de poder.',ph4:'Plaza de Bolívar: escenario de marchas a favor y en contra',
s3k:'Para pensar',s3h:'Las dos miradas',s3p:'El mismo hecho se lee distinto según el lado. Aquí están los argumentos de cada uno, para que usted compare.',s3q:'Preguntas para no tragar entero',s3v:'Cómo vigilar usted mismo',
s4k:'Actualizado por robot cada 30 minutos',s4h:'Hoy',s5h:'Fuentes',s5p:'Todas las cifras vienen de estas fuentes. Haga clic para verificarlas.',s5f:'Fotos',s5n:'Inspirada en un video de @chechosangui sobre el establecimiento. Esta app presenta los datos y las posiciones de distintos sectores; no habla en nombre de ningún partido.',
share:'Compartir',updated:'Noticias actualizadas',nonews:'El robot todavía no ha traído noticias. Pulse Actualizar en unos minutos.',all:'Todas',newb:'NUEVA',hoyRes:n=>`${n} noticias nuevas en las últimas 24 horas sobre el poder, el Congreso y la austeridad.`,copied:'Enlace copiado',refreshed:'Actualizado',
shareTxt:'¿Qué es el establecimiento? Mire la explicación y los datos de Colombia aquí:'},
en:{refresh:'Refresh',kicker:'Analysis · Colombia · Explained',heroT:'of what happens in Colombia makes more sense once you know what "the establishment" is',heroP:'What it is, who it includes, how it works and what the data says. With both sides, so you can draw your own conclusions.',
t1:'1 · What is it?',t2:'2 · Colombia\'s reality',t3:'3 · Both sides',t4:'Today',t5:'Sources',
s1k:'Box 1',s1h:'What is "the establishment"?',s1p:'It is the set of groups that have built up political, economic and institutional power over decades and keep their influence no matter who wins the presidency. It is not an office or a party: it is a network of positions from which doors are opened or closed.',
ph1:'National Capitol, Bogotá: where laws and political support are negotiated',s1q:'Who is usually pointed to as part of it?',
s1n:'Note: not everyone in these sectors is "the establishment". What matters is their position in the power structure and their ability to shape decisions.',
s1m:'The table: tap it and see what happens',s1mp:'Picture a table where the same people have sat for years deciding who gets backing, contracts and jobs. Press "Change the rules" to see who loses their seat.',mesaBtn:'Change the rules',mesaBtn2:'Back to how it was',tbl:'Jobs · Contracts · Political backing',tbl2:'New rules: merit, open bidding and austerity',
s1c:'How it works, step by step',ph2:'Casa de Nariño: winning the presidency is not the same as governing',s1w:'A word everyone uses',
s1wp:'The term does not belong to one side. Gustavo Petro took office in 2022 presenting himself as a break with the traditional establishment, and today supporters of President Abelardo de la Espriella use the same word to explain the resistance to his government. That is why the data matters, not just the speeches.',
s2k:'Box 2',s2h:'Colombia\'s reality in numbers',s2p:'What studies and official agencies say about the concentration of power, land, contracts and corruption.',ph3:'The countryside: where land concentration is most visible',s2t:'The current moment (2026)',s2tp:'How the struggle between the Government, Congress and power groups is playing out today.',ph4:'Plaza de Bolívar: stage for marches for and against',
s3k:'Think about it',s3h:'Both sides',s3p:'The same fact reads differently depending on the side. Here are the arguments of each, so you can compare.',s3q:'Questions so you don\'t swallow it whole',s3v:'How to keep watch yourself',
s4k:'Updated by a robot every 30 minutes',s4h:'Today',s5h:'Sources',s5p:'Every figure comes from these sources. Tap to check them.',s5f:'Photos',s5n:'Inspired by a video by @chechosangui about the establishment. This app presents data and the positions of different sectors; it does not speak for any party.',
share:'Share',updated:'News updated',nonews:'The robot has not brought news yet. Press Refresh in a few minutes.',all:'All',newb:'NEW',hoyRes:n=>`${n} new stories in the last 24 hours about power, Congress and austerity.`,copied:'Link copied',refreshed:'Updated',
shareTxt:'What is "the establishment"? See the explanation and Colombia\'s data here:'}
};

const CHIPS = {es:['Maquinarias de partidos','Grandes financiadores de campañas','Contratistas del Estado','Grandes empresarios','Medios de comunicación','Jueces, magistrados y fiscales','Altos funcionarios de la burocracia','Clanes políticos regionales'],
en:['Party machines','Big campaign donors','State contractors','Big business','Media','Judges, magistrates and prosecutors','Senior bureaucrats','Regional political clans']};

const SEATS = {es:['Partidos','Financiadores','Contratistas','Empresarios','Medios','Altas cortes','Burocracia','Clanes'],en:['Parties','Donors','Contractors','Business','Media','High courts','Bureaucracy','Clans']};

const STEPS = {es:[
['Se financia la campaña','Personas y empresas aportan a candidatos. Transparencia por Colombia encontró que cerca de un tercio de los financiadores terminan contratando con el Estado.'],
['Se reparte el poder','Para aprobar leyes, el Gobierno negocia apoyos en el Congreso. Históricamente eso se ha pagado con cargos y presupuesto ("cuotas" o "mermelada").'],
['Se asignan los contratos','Cuando un contrato se da "a dedo" (contratación directa) hay menos competencia y es más fácil favorecer a los cercanos.'],
['Se defienden los privilegios','Si un gobierno intenta cerrar esas llaves, quienes pierden reaccionan: votos en contra, campañas de opinión, demandas o alianzas entre sectores que antes eran rivales.']],
en:[
['Campaigns get funded','People and companies donate to candidates. Transparencia por Colombia found that about one in three donors later contract with the State.'],
['Power gets shared out','To pass laws, governments negotiate support in Congress. Historically that has been paid with jobs and budget ("quotas" or "jam").'],
['Contracts get assigned','When a contract is handed out directly (no open bidding) there is less competition and it is easier to favor insiders.'],
['Privileges get defended','If a government tries to shut those taps, those who lose push back: votes against, opinion campaigns, lawsuits or alliances between former rivals.']]};

const STATS = {es:[
[71,'','familias','Forman la élite política que de forma repetida ha ocupado el poder en el Gobierno nacional y el Congreso entre 1991 y 2022.','Pearce y Velasco, ¿Quién manda en Colombia? (LSE / U. Javeriana)'],
[0.89,'','Gini de la tierra','Concentración de los predios privados rurales (0 = igualdad, 1 = un solo dueño). El latifundio es el 1 % de los predios pero ocupa cerca del 40 % del área rural; el microfundio es el 62,2 % de los predios en apenas el 4,2 % del área.','IGAC, Propiedad Rural en Colombia 2025 (feb. 2026)'],
[0.531,'','Gini del ingreso','Desigualdad de ingresos en 2025, la más baja en seis años (0,551 en 2024). Aun así, Colombia sigue entre los países más desiguales del mundo. Pobreza monetaria: 28 %.','DANE, Pobreza Monetaria 2025 (jun. 2026)'],
[37,'/100','corrupción percibida','Índice de Percepción de la Corrupción 2025: puesto 99 de 182. Bajó desde 40 puntos en 2023. Debajo de 50 indica corrupción significativa en el sector público.','Transparencia Internacional / Transparencia por Colombia'],
[70,'%','contratación directa','Parte de la actividad del SECOP que corresponde a contratos directos, sin competencia abierta. En entidades nacionales, 2 de cada 3 contratos tras la Ley de Garantías de 2026 fueron directos.','Colombia Compra Eficiente; Transparencia por Colombia (jul. 2026)'],
[35.6,'%','donantes que contratan','De los financiadores de campañas a la Cámara 2018-2022 terminaron contratando con el Estado (29,8 % en el Senado).','Transparencia por Colombia, Elecciones y Contratos']],
en:[
[71,'','families','Make up the political elite that has repeatedly held power in the national Government and Congress between 1991 and 2022.','Pearce & Velasco, Who rules Colombia? (LSE / U. Javeriana)'],
[0.89,'','land Gini','Concentration of private rural land (0 = equality, 1 = a single owner). Large estates are 1% of plots but cover about 40% of rural area; tiny plots are 62.2% of plots on just 4.2% of the area.','IGAC, Rural Property in Colombia 2025 (Feb 2026)'],
[0.531,'','income Gini','Income inequality in 2025, the lowest in six years (0.551 in 2024). Colombia is still among the most unequal countries. Monetary poverty: 28%.','DANE, Monetary Poverty 2025 (Jun 2026)'],
[37,'/100','perceived corruption','Corruption Perceptions Index 2025: ranked 99 of 182, down from 40 points in 2023. Below 50 signals significant public-sector corruption.','Transparency International / Transparencia por Colombia'],
[70,'%','direct contracting','Share of SECOP activity made up of direct contracts without open competition. In national agencies, 2 of every 3 contracts after the 2026 Guarantees Law period were direct.','Colombia Compra Eficiente; Transparencia por Colombia (Jul 2026)'],
[35.6,'%','donors who get contracts','Share of 2018-2022 House campaign donors who went on to contract with the State (29.8% for the Senate).','Transparencia por Colombia, Elections & Contracts']]};

const TL = {es:[
['21 jun 2026','De la Espriella gana la Presidencia','Ganó la segunda vuelta con 49,6 % frente a 48,7 % de Iván Cepeda. Hizo campaña criticando al establecimiento económico de Bogotá y Medellín, que al final terminó apoyando su candidatura.'],
['20 jul 2026','Alerta por su seguridad','Su equipo denunció información de inteligencia sobre un presunto plan del ELN y disidencias para atentar contra él, con un pago de hasta $3.000 millones. Las autoridades reforzaron su esquema.'],
['7 ago 2026','Posesión con promesa de austeridad','Prometió una Casa de Nariño sin cargos para pagar favores políticos ni cuotas burocráticas.'],
['Ago - nov 2026','Un Gobierno lejos del Congreso','Los ministerios quedaron cerrados para los partidos de la coalición. La Silla Vacía lo describe como la relación más distante con el Congreso en la historia reciente al arrancar un gobierno.'],
['14 oct y 19 nov','Dos grandes marchas en contra','La oposición, con Gustavo Petro a la cabeza, convocó protestas contra la Ley de Rescate Económico.'],
['3 dic 2026','Anuncio de recorte de $24 billones','Cerca del 1 % del PIB: $12 billones en nómina (20 % menos), $4 billones en contratos de prestación de servicios y $8 billones en transferencias y fondos. No detalló qué entidades; dijo que necesita las facultades de la Ley de Rescate.'],
['4 dic 2026','Insubsistente por presuntos sobornos','Ordenó sacar de inmediato a un subgerente de ENTerritorio señalado de pedir sobornos.'],
['16-21 dic 2026','La Ley de Rescate, en sesiones extra','Recibe críticas del Centro Democrático, de Salvación Nacional, de partidos tradicionales cuyas estructuras toca el recorte y de la oposición. El recaudo esperado cayó unos $27 billones frente a la propuesta inicial. El Congreso sesiona hasta el 21 de diciembre.']],
en:[
['Jun 21, 2026','De la Espriella wins the presidency','He won the runoff with 49.6% against 48.7% for Iván Cepeda. He campaigned against the economic establishment of Bogotá and Medellín, which ended up backing him.'],
['Jul 20, 2026','Security alert','His team reported intelligence about an alleged ELN and dissident plot against his life, with a payment of up to COP 3 billion. His protection was reinforced.'],
['Aug 7, 2026','Inauguration with an austerity promise','He promised a presidential office with no posts to pay political favors and no bureaucratic quotas.'],
['Aug - Nov 2026','A Government far from Congress','Ministries were closed to coalition parties. La Silla Vacía describes it as the most distant start with Congress in recent history.'],
['Oct 14 & Nov 19','Two big marches against','The opposition, led by Gustavo Petro, called protests against the Economic Rescue Law.'],
['Dec 3, 2026','COP 24 trillion cut announced','About 1% of GDP: 12 trillion in payroll (20% less), 4 trillion in service contracts and 8 trillion in transfers and funds. He did not say which agencies; he said he needs the powers in the Rescue Law.'],
['Dec 4, 2026','Official fired over alleged bribes','He ordered the immediate removal of an ENTerritorio deputy manager accused of seeking bribes.'],
['Dec 16-21, 2026','Rescue Law in extra sessions','Criticized by Centro Democrático, Salvación Nacional, traditional parties whose structures the cuts touch, and the opposition. Expected revenue fell about COP 27 trillion from the original bill. Congress sits until Dec 21.']]};

const VS = {es:[
['a','Lo que dicen quienes apoyan al Gobierno',['La resistencia aparece cuando la austeridad empieza a tocar puestos, contratos y privilegios de quienes siempre se beneficiaron.','Quien recomendaba funcionarios pierde influencia; quien tenía el contrato asegurado ahora tiene que competir.','No hace falta que se pongan de acuerdo: basta un interés común para que sectores opuestos ataquen al mismo tiempo.','Por eso piden rodear al presidente y cuidar su seguridad.']],
['b','Lo que dicen sus críticos',['"Establecimiento" lo han usado todos los gobiernos para explicar a sus opositores; también lo hizo Petro.','Muchas críticas a la Ley de Rescate vienen de aliados del Gobierno y son de fondo: IVA a alimentos, carga a las empresas, facultades extraordinarias que concentran poder en el presidente.','La oposición dice que la reforma deja un recaudo regresivo; la Defensoría le pidió proteger a todos los periodistas, también a los críticos.','Recuerdan que parte del poder económico terminó respaldando su campaña.']]],
en:[
['a','What Government supporters say',['Resistance shows up when austerity starts to hit the jobs, contracts and privileges of those who always benefited.','Whoever used to recommend officials loses influence; whoever had a guaranteed contract now has to compete.','They do not need to coordinate: a shared interest is enough for rival sectors to attack at once.','So they call to rally around the president and protect his safety.']],
['b','What his critics say',['Every government has used "establishment" to explain its opponents; Petro did too.','Many objections to the Rescue Law come from Government allies and are about substance: VAT on food, the load on companies, extraordinary powers that concentrate power in the president.','The opposition says the reform leaves regressive tax collection; the Ombudsman asked him to protect all journalists, including critics.','They point out that part of the economic elite ended up backing his campaign.']]]};

const QS = {es:['Cuando alguien critica una medida, ¿es porque pierde un privilegio o porque tiene un argumento de fondo? Pueden ser las dos cosas.','¿Quién gana y quién pierde con cada recorte o impuesto? Mire las cifras, no solo los titulares.','¿Los nuevos funcionarios llegaron por mérito o por cercanía? Eso aplica para cualquier gobierno.','¿Lo que leo viene con fuente verificable?'],
en:['When someone criticizes a measure, is it because they lose a privilege or because they have a real argument? It can be both.','Who wins and who loses with each cut or tax? Check the numbers, not just the headlines.','Did new officials arrive on merit or closeness? That applies to any government.','Does what I am reading come with a source I can check?']};

const TOOLS = {es:[['SECOP II','Busque los contratos de su municipio o de cualquier entidad.','https://community.secop.gov.co/'],['Cuentas Claras (CNE)','Vea quién financió cada campaña.','https://www.cnecuentasclaras.gov.co/'],['Congreso Visible','Cómo vota cada congresista.','https://congresovisible.uniandes.edu.co/'],['Monitor Ciudadano','Hechos de corrupción documentados.','https://www.monitorciudadano.co/']],
en:[['SECOP II','Look up the contracts of your town or any agency.','https://community.secop.gov.co/'],['Cuentas Claras (CNE)','See who funded each campaign.','https://www.cnecuentasclaras.gov.co/'],['Congreso Visible','How each lawmaker votes.','https://congresovisible.uniandes.edu.co/'],['Monitor Ciudadano','Documented corruption cases.','https://www.monitorciudadano.co/']]};

const SRCS = [
['Pearce y Velasco, Élites, poder y principios de dominación en Colombia 1991-2022 (LSE)','https://www2.lse.ac.uk/lacc/assets/documents/PEARCE-VELASCO-ELITES-Y-PODER-EN-COLOMBIA-1991-2022.pdf'],
['El Espectador: las 71 familias que han manejado el Estado','https://www.elespectador.com/el-magazin-cultural/la-suma-de-las-voces/las-familias-e-individuos-que-han-manejado-el-estado-en-colombia-antes-de-petro-1991-2022/'],
['IGAC: Propiedad Rural en Colombia 2025','https://www.igac.gov.co/noticias/radiografia-actualizada-de-la-tierra-en-colombia-el-igac-lanza-en-icarrd20-la-segunda-edicion-de-su-estudio-sobre-propiedad-rural'],
['DANE: Pobreza Monetaria 2025','https://www.dane.gov.co/files/operaciones/PM/cp-PM-2025.pdf'],
['Transparencia por Colombia: Hoja de datos IPC 2025','https://transparenciacolombia.org.co/wp-content/uploads/2026/02/Hoja-de-Datos-IPC-2025.pdf'],
['Colombia Compra Eficiente: SECOP y contratación directa','https://www.colombiacompra.gov.co/archivos/27272'],
['Portafolio: contratación tras la Ley de Garantías','https://www.portafolio.co/economia/gobierno/contratacion-post-elecciones-luego-de-la-ley-de-garantias-se-firmaron-contratos-por-7-billones-en-solo-3-semanas-498632'],
['Asuntos Legales: financiación de campañas y contratos','https://www.asuntoslegales.com.co/analisis/mario-alberto-cajas-sarria-4358344/la-financiacion-de-campanas-o-la-via-rapida-para-contratar-con-el-estado-4474703'],
['CIDOB: biografía de Abelardo de la Espriella','https://www.cidob.org/lider-politico/abelardo-espriella-otero'],
['La Silla Vacía: resultado de la segunda vuelta','https://www.lasillavacia.com/?p=428464'],
['El Colombiano: alerta por plan de atentado','https://www.elcolombiano.com/colombia/amenaza-plan-atentar-abelardo-de-la-espriella-empalme-regional-AL39013120'],
['El Colombiano: promesa sin cuotas burocráticas','https://www.elcolombiano.com/negocios/recorte-gasto-estado-abelardo-de-la-espriella-IH39587438'],
['La Silla Vacía: la relación con el Congreso','https://www.lasillavacia.com/?p=462663'],
['Vanguardia: las marchas del 14 de octubre y 19 de noviembre','https://www.vanguardia.com/opinion/columnistas/2026/11/21/ni-abelardo-ni-petro-las-calles-piden-otro-rumbo/'],
['Cambio: recorte de $24 billones','https://cambiocolombia.com/poder/articulo/2026/12/de-la-espriella-promete-recorte-de-24-billones-nomina-contratistas'],
['La República: insubsistente subgerente de ENTerritorio','https://www.larepublica.co/economia/de-la-espriella-declara-insubsistente-a-subgerente-de-enterritorio-por-presuntos-sobornos-4540684'],
['La República: sesiones extra para la Ley de Rescate','https://www.larepublica.co/economia/siga-el-cubrimiento-en-vivo-de-la-discusion-de-la-ley-de-rescate-en-el-congreso-4548290'],
['Cambio: críticas a la Ley de Rescate','https://cambiocolombia.com/economia/articulo/2026/11/ley-rescate-economico-criticas-votos-congreso-negociaciones-iva-medidas'],
['El Tiempo: carta de la Defensora del Pueblo','https://www.eltiempo.com/justicia/paz-y-derechos-humanos/defensora-del-pueblo-envia-carta-a-de-la-espriella-con-observaciones-sobre-anuncios-de-su-gobierno-3576089']
];

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const L = () => T[LANG];

async function getJSON(path){
  const bust = '?t=' + Date.now();
  try{ const r = await fetch(RAW + path + bust,{cache:'no-store'}); if(r.ok) return await r.json(); }catch(e){}
  try{ const r = await fetch('./' + path + bust,{cache:'no-store'}); if(r.ok) return await r.json(); }catch(e){}
  return null;
}
function imgURL(k){ return RAW + 'img/' + k + '.jpg'; }
function setBg(el,k){
  const u = imgURL(k), loc = './img/' + k + '.jpg';
  const tryLoad = (src, next) => { const i = new Image(); i.onload = () => { el.style.backgroundImage = `url("${src}")`; el.classList.add('has'); }; i.onerror = next; i.src = src; };
  tryLoad(u, () => tryLoad(loc, () => {}));
}
function fmtDate(d){ return new Intl.DateTimeFormat(LANG==='es'?'es-CO':'en-US',{timeZone:TZ,dateStyle:'full',timeStyle:'short'}).format(d); }
function toast(m){ const t=$('#toast'); t.textContent=m; t.classList.add('on'); setTimeout(()=>t.classList.remove('on'),1800); }

function render(){
  document.documentElement.lang = LANG;
  $$('[data-t]').forEach(e => { const v = L()[e.dataset.t]; if(typeof v === 'string') e.textContent = v; });
  $('#btnLang').textContent = LANG === 'es' ? 'EN' : 'ES';
  $('#chips').innerHTML = CHIPS[LANG].map((c,i)=>`<span class="chip" style="animation-delay:${i*.07}s">${c}</span>`).join('');
  $('#steps').innerHTML = STEPS[LANG].map(s=>`<div class="step"><div><h3>${s[0]}</h3><p>${s[1]}</p></div></div>`).join('');
  $('#stats').innerHTML = STATS[LANG].map(s=>`<div class="card"><div class="num" data-to="${s[0]}" data-suf="${s[1]}">0</div><h3>${s[2]}</h3><p>${s[3]}</p><span class="src">${s[4]}</span></div>`).join('');
  $('#tl').innerHTML = TL[LANG].map(s=>`<div class="it"><div class="d">${s[0]}</div><h3>${s[1]}</h3><p>${s[2]}</p></div>`).join('');
  $('#vs').innerHTML = VS[LANG].map(c=>`<div class="col ${c[0]}"><h3>${c[1]}</h3><ul>${c[2].map(x=>`<li>${x}</li>`).join('')}</ul></div>`).join('');
  $('#qs').innerHTML = QS[LANG].map(q=>`<div class="q">${q}</div>`).join('');
  $('#tools').innerHTML = TOOLS[LANG].map(t=>`<a class="card nw" href="${t[2]}" target="_blank" rel="noopener"><h3>${t[0]}</h3><p>${t[1]}</p></a>`).join('');
  $('#srcs').innerHTML = SRCS.map(s=>`<li><a href="${s[1]}" target="_blank" rel="noopener">${s[0]}</a></li>`).join('');
  buildMesa(); observe(); renderNews(); ticker();
}

let mesaOut = false;
function buildMesa(){
  const m = $('#mesa'); m.querySelectorAll('.seat').forEach(s=>s.remove());
  SEATS[LANG].forEach((n,i)=>{ const a = i/8*Math.PI*2 - Math.PI/2; const s = document.createElement('div'); s.className='seat'+(mesaOut && i<6?' out':''); s.textContent=n; s.style.left=(50+40*Math.cos(a))+'%'; s.style.top=(50+40*Math.sin(a))+'%'; m.appendChild(s); });
  $('#tblTxt').textContent = mesaOut ? L().tbl2 : L().tbl;
  $('#btnMesa').textContent = mesaOut ? L().mesaBtn2 : L().mesaBtn;
}
$('#btnMesa').onclick = () => { mesaOut = !mesaOut; buildMesa(); };

function countUp(el){
  const to = parseFloat(el.dataset.to), suf = el.dataset.suf, dec = (String(to).split('.')[1]||'').length, t0 = performance.now();
  const step = n => { const p = Math.min(1,(n-t0)/1400), v = to*(1-Math.pow(1-p,3)); el.textContent = v.toLocaleString(LANG==='es'?'es-CO':'en-US',{minimumFractionDigits:dec,maximumFractionDigits:dec}) + suf; if(p<1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}
let io;
function observe(){
  if(io) io.disconnect();
  io = new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('vis'); const n=e.target.querySelector('.num'); if(n && !n.dataset.done){ n.dataset.done=1; countUp(n);} io.unobserve(e.target);} }),{threshold:.15});
  $$('.card,.tl .it').forEach(c=>io.observe(c));
}

// Tabs
$$('#tabs button').forEach(b=>b.onclick=()=>{ $$('#tabs button').forEach(x=>x.classList.toggle('on',x===b)); $$('section.tab').forEach(s=>s.classList.toggle('on',s.id===b.dataset.tab)); observe(); window.scrollTo({top:$('.ticker').offsetTop,behavior:'smooth'}); });

// News
let NEWS = null, FILTER = 'all';
const CATS = {es:{poder:'Poder y Congreso',austeridad:'Recorte y austeridad',contratos:'Contratos y corrupción',oposicion:'Oposición y marchas'},en:{poder:'Power & Congress',austeridad:'Cuts & austerity',contratos:'Contracts & corruption',oposicion:'Opposition & marches'}};
function renderNews(){
  const f = $('#filters'), box = $('#news');
  f.innerHTML = [['all',L().all],...Object.entries(CATS[LANG])].map(([k,v])=>`<button data-f="${k}" class="${FILTER===k?'on':''}">${v}</button>`).join('');
  f.querySelectorAll('button').forEach(b=>b.onclick=()=>{FILTER=b.dataset.f; renderNews();});
  const now = new Date();
  $('#hoyFecha').textContent = fmtDate(now);
  if(!NEWS || !NEWS.items || !NEWS.items.length){ box.innerHTML = `<p>${L().nonews}</p>`; $('#hoyRes').textContent=''; return; }
  const day = 864e5, fresh = NEWS.items.filter(n=>now - new Date(n.fecha) < day);
  $('#hoyRes').textContent = L().hoyRes(fresh.length);
  const items = NEWS.items.filter(n=>FILTER==='all'||n.cat===FILTER).slice(0,40);
  box.innerHTML = items.map(n=>{ const isNew = now - new Date(n.fecha) < day; return `<a class="nw ${isNew?'new':''}" href="${n.link}" target="_blank" rel="noopener">${isNew?`<span class="badge">${L().newb}</span>`:''}<strong>${n.titulo}</strong><br><small>${n.fuente||''} · ${fmtDate(new Date(n.fecha))}</small></a>`; }).join('');
  $('#upd').textContent = NEWS.actualizado ? `${L().updated}: ${fmtDate(new Date(NEWS.actualizado))}` : '';
}
function ticker(){
  const base = (NEWS && NEWS.items && NEWS.items.length) ? NEWS.items.slice(0,8).map(n=>n.titulo) : STATS[LANG].map(s=>`${s[0]}${s[1]} ${s[2]}`);
  const s = base.join('   ///   ') + '   ///   ';
  $('#tick').textContent = s + s;
}
async function loadAll(manual){
  NEWS = await getJSON('data/noticias.json');
  const cred = await getJSON('img/credits.json');
  if(cred) $('#credits').innerHTML = Object.entries(cred).map(([k,c])=>`<li>${k}: <a href="${c.page}" target="_blank" rel="noopener">${c.title}</a> · ${c.author||''} · ${c.license||''}</li>`).join('');
  renderNews(); ticker();
  if(manual) toast(L().refreshed);
}

// Photos
setBg($('#heroPh'),'hero');
$$('.photo[data-img]').forEach(el=>setBg(el, el.dataset.img));

// Buttons
$('#btnLang').onclick = () => { LANG = LANG==='es'?'en':'es'; localStorage.setItem('lang',LANG); render(); };
$('#btnRef').onclick = () => loadAll(true);
const url = 'https://el-establecimiento.netlify.app/';
$('#btnShare').onclick = async () => { const d={title:document.title,text:L().shareTxt,url}; if(navigator.share){ try{await navigator.share(d);}catch(e){} } else { await navigator.clipboard.writeText(url); toast(L().copied);} };
const setWa = () => $('#btnWa').href = 'https://wa.me/?text=' + encodeURIComponent(L().shareTxt + ' ' + url);

render(); setWa(); $('#btnLang').addEventListener('click', setWa);
loadAll(false);
setInterval(()=>loadAll(false), 5*60*1000);
if('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
