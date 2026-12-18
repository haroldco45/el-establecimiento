// Robot de noticias: Google News RSS -> data/noticias.json (sin dependencias)
// Solo deja noticias de Colombia sobre el tema: poder, Congreso, recorte/austeridad, contratos y corrupción, oposición.
import fs from 'node:fs';

const QUERIES = [
  'establecimiento político Colombia', 'cuotas burocráticas Colombia', 'mermelada Congreso Colombia',
  'De la Espriella Congreso', 'facultades extraordinarias De la Espriella', 'coalición de gobierno De la Espriella',
  'Ley de Rescate Económico', 'recorte burocrático De la Espriella', 'austeridad Gobierno De la Espriella', 'recorte nómina Estado Colombia',
  'contratación directa Colombia', 'contratos a dedo Colombia', 'Contraloría contrato irregular', 'Procuraduría contratos corrupción',
  'financiación de campañas contratistas Colombia', 'oposición Gobierno De la Espriella', 'Pacto Histórico Gobierno De la Espriella'
];

const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const has = (t, list) => list.some(w => t.includes(w));

// Palabras del tema (al menos una debe aparecer en el título)
const TEMA = {
  austeridad: ['ley de rescate', 'rescate economico', 'rescate fiscal', 'reforma tributaria', 'tributaria', 'recorte', 'austeridad', 'facultades extraordinarias', 'nomina', 'supresion de entidades', 'fusion de entidades', 'gasto publico', 'regla fiscal', 'presupuesto 2027', 'crisis fiscal', 'facultad', 'ministerios', 'entidades publicas'],
  contratos: ['contratacion directa', 'contratos a dedo', 'a dedo', 'contratadero', 'contratista', 'contrato', 'licitacion', 'secop', 'corrupcion', 'soborno', 'sobrecosto', 'peculado', 'contraloria', 'procuraduria', 'financiacion de campana', 'financiadores', 'cuentas claras', 'insubsistente'],
  poder: ['establecimiento', 'elite', 'cuotas burocraticas', 'cuota burocratica', 'cuotas politicas', 'mermelada', 'clientelismo', 'burocracia', 'privilegios', 'congreso', 'senado', 'camara de representantes', 'plenaria', 'coalicion', 'bancada', 'gabinete', 'ministro', 'partido'],
  oposicion: ['oposicion', 'pacto historico', 'petro', 'cepeda', 'marcha', 'protesta', 'paro nacional', 'demanda', 'derecho a replica', 'defensoria', 'contradictores', 'enemigos', 'detractores']
};
// Debe ser de Colombia (al menos una)
const COLOMBIA = ['colombia', 'rescate economico', 'rescate fiscal', 'reforma tributaria', 'plenaria', 'camara aprueba', 'establecimiento politico', 'billones', 'cuotas burocraticas', 'mermelada', 'colombian', 'de la espriella', 'abelardo', 'petro', 'cepeda', 'congreso', 'senado', 'camara de representantes', 'ley de rescate', 'contraloria', 'procuraduria', 'fiscalia', 'secop', 'pacto historico', 'centro democratico', 'salvacion nacional', 'partido liberal', 'partido conservador', 'cambio radical', 'partido de la u', 'minhacienda', 'ministerio de hacienda', 'casa de narino', 'ecopetrol', 'dian', 'icbf', 'sena', 'unp', 'gobernacion', 'alcaldia', 'concejo de', 'asamblea de', 'bogota', 'medellin', 'cali', 'barranquilla', 'cartagena', 'antioquia', 'caucasia', 'monteria', 'sincelejo', 'bucaramanga'];
// Fuera del tema o de otro país
const FUERA = ['mexico', 'sheinbaum', 'edomex', 'nahle', 'argentina', 'milei', 'sturzenegger', 'en espana', 'de espana', 'psoe', 'pedro sanchez', 'peru', 'chile', 'ecuador', 'venezuela', 'maduro', 'cuba', 'nicaragua', 'trump', 'estados unidos', 'brasil', 'lula',
  'futbol', 'seleccion colombia', 'gol ', 'reality', 'farandula', 'horoscopo', 'receta', 'turistic', 'clima', 'lluvias', 'accidente', 'capturado por hurto', 'camaleon', 'moda', 'lujo', 'alcaldia de ibague 2027', 'precandidatura', 'candidatura a la alcaldia', 'lotería', 'loteria', 'chance', 'resultados',
  'pegasus', 'espia', 'drones', 'ataque con', 'escudo de las americas', 'congreso nacional', '2027 y 2030', 'titulos falsos', 'se durmio', 'otoniel', 'clan del golfo', 'colombia mayor', 'apagon', 'ee.uu', 'eeuu', 'democrata', 'republicano', 'filtran', 'curiosa', 'abrazos', 'video viral', 'se viraliza', 'polemica escena'];
const FUENTES_FUERA = ['facebook', 'youtube', 'tiktok', 'instagram', 'x.com', 'forbes mexico', 'tv azteca', 'agencia nova', 'modaes', 'center for biological', 'seunonoticias', 'tenemos noticias', 'heraldo usa', 'periodico el orbe'];

function clasificar(titulo, fuente) {
  const t = norm(titulo), f = norm(fuente || '');
  if (has(f, FUENTES_FUERA)) return null;
  if (has(t, FUERA)) return null;
  if (!has(t, COLOMBIA)) return null;
  // orden de prioridad: el tema más específico gana
  for (const cat of ['austeridad', 'contratos', 'poder', 'oposicion']) {
    if (has(t, TEMA[cat])) {
      // "poder" y "oposición" solos son muy amplios: exigir una señal de Gobierno, Congreso o poder
      if ((cat === 'poder' || cat === 'oposicion') && !has(t, ['de la espriella', 'abelardo', 'gobierno', 'congreso', 'senado', 'camara', 'establecimiento', 'mermelada', 'cuota', 'burocra', 'privilegio', 'elite', 'coalicion', 'ley de rescate'])) return null;
      return cat;
    }
  }
  return null;
}

const dec = s => s.replace(/<!\[CDATA\[(.*?)\]\]>/gs, '$1').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').trim();
const tag = (x, t) => { const m = x.match(new RegExp(`<${t}[^>]*>([\\s\\S]*?)</${t}>`)); return m ? dec(m[1]) : ''; };
const LIMITE = Date.now() - 10 * 864e5; // solo los últimos 10 días

const out = [], seen = new Set(); let descartadas = 0;
for (const q of QUERIES) {
  const u = `https://news.google.com/rss/search?q=${encodeURIComponent(q + ' when:7d')}&hl=es-419&gl=CO&ceid=CO:es-419`;
  try {
    const xml = await (await fetch(u, { headers: { 'User-Agent': 'Mozilla/5.0 VibrasPositivasHM-robot' } })).text();
    for (const it of xml.split('<item>').slice(1)) {
      let titulo = tag(it, 'title'); const fuente = tag(it, 'source');
      if (fuente && titulo.endsWith(' - ' + fuente)) titulo = titulo.slice(0, -(fuente.length + 3));
      titulo = titulo.replace(/\s*\|\s*[^|]+$/, '').trim(); // quita "| El Colombiano" al final
      const fecha = new Date(tag(it, 'pubDate'));
      const key = norm(titulo).replace(/[^a-z0-9 ]/g, '').slice(0, 60);
      if (!titulo || seen.has(key) || isNaN(fecha) || fecha < LIMITE) continue;
      seen.add(key);
      const cat = clasificar(titulo, fuente);
      if (!cat) { descartadas++; continue; }
      out.push({ titulo, link: tag(it, 'link'), fuente, fecha: fecha.toISOString(), cat });
    }
  } catch (e) { console.error('fallo', q, e.message); }
}
out.sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
console.log('noticias del tema:', out.length, '· descartadas:', descartadas);
if (process.argv[2] === '--test') { out.forEach(n => console.log(n.cat, '|', n.titulo)); process.exit(0); }
if (out.length) {
  fs.mkdirSync('data', { recursive: true });
  fs.writeFileSync('data/noticias.json', JSON.stringify({ actualizado: new Date().toISOString(), items: out.slice(0, 80) }, null, 1));
} else console.log('sin noticias, no se toca el archivo');

export { clasificar };
