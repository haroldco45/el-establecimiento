// Robot de noticias: Google News RSS -> data/noticias.json (sin dependencias)
import fs from 'node:fs';
const Q = {
  poder: ['establecimiento Colombia poder', 'De la Espriella Congreso coalición', 'cuotas burocráticas Colombia'],
  austeridad: ['Ley de Rescate Económico', 'recorte burocrático De la Espriella', 'austeridad Gobierno Colombia'],
  contratos: ['contratación directa Colombia SECOP', 'corrupción contratos Colombia Contraloría', 'financiación campañas contratistas Colombia'],
  oposicion: ['oposición Gobierno De la Espriella', 'Pacto Histórico marcha Gobierno', 'Defensoría del Pueblo Gobierno De la Espriella']
};
const dec = s => s.replace(/<!\[CDATA\[(.*?)\]\]>/gs,'$1').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>').trim();
const tag = (x,t) => { const m = x.match(new RegExp(`<${t}[^>]*>([\\s\\S]*?)</${t}>`)); return m ? dec(m[1]) : ''; };
const out = [], seen = new Set();
for (const [cat, qs] of Object.entries(Q)) for (const q of qs) {
  const u = `https://news.google.com/rss/search?q=${encodeURIComponent(q + ' when:7d')}&hl=es-419&gl=CO&ceid=CO:es-419`;
  try {
    const xml = await (await fetch(u, {headers:{'User-Agent':'Mozilla/5.0 VibrasPositivasHM-robot'}})).text();
    for (const it of xml.split('<item>').slice(1)) {
      let titulo = tag(it,'title'); const fuente = tag(it,'source');
      if (fuente && titulo.endsWith(' - ' + fuente)) titulo = titulo.slice(0, -(fuente.length + 3));
      const key = titulo.toLowerCase().slice(0, 70);
      if (!titulo || seen.has(key)) continue; seen.add(key);
      out.push({ titulo, link: tag(it,'link'), fuente, fecha: new Date(tag(it,'pubDate')).toISOString(), cat });
    }
  } catch (e) { console.error('fallo', q, e.message); }
}
out.sort((a,b) => new Date(b.fecha) - new Date(a.fecha));
if (out.length) {
  fs.mkdirSync('data', {recursive:true});
  fs.writeFileSync('data/noticias.json', JSON.stringify({ actualizado: new Date().toISOString(), items: out.slice(0, 120) }, null, 1));
  console.log('noticias:', out.length);
} else console.log('sin noticias, no se toca el archivo');
