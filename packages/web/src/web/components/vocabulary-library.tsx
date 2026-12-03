import {useState} from 'react';
import {BookOpen, Search, Volume2} from 'lucide-react';
import {vocabulary, verbs} from '../lib/vocabulary';
import {stopAudio} from './lesson-panel';

const categories = ['Animales','Colores','Frutas','Comidas','Verbos'] as const;
type Category = typeof categories[number];
const normalize = (value:string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const count = Object.values(vocabulary).reduce((sum,items)=>sum+items.length,0);

export function VocabularyLibrary(){
 const [category,setCategory]=useState<Category>('Animales');
 const [query,setQuery]=useState('');
 const [limit,setLimit]=useState(24);
 const [audioError,setAudioError]=useState(false);
 const term=normalize(query.trim());
 const matching=(record:string[])=>normalize(record.join(' ')).includes(term);
 const words=category==='Verbos'?[]:vocabulary[category].filter(matching);
 const filteredVerbs=category==='Verbos'?verbs.filter(row=>matching([...row,`will ${row[0]}`])):[];
 const size=category==='Verbos'?filteredVerbs.length:words.length;
 function speak(text:string){
  setAudioError(false); stopAudio();
  if(!('speechSynthesis' in window)){setAudioError(true);return;}
  window.speechSynthesis.cancel();
  const utterance=new SpeechSynthesisUtterance(text);utterance.lang='en-US';utterance.rate=.85;
  const voice=window.speechSynthesis.getVoices().find(v=>v.lang.toLowerCase()==='en-us'); if(voice)utterance.voice=voice;
  utterance.onerror=(event)=>{if(!['canceled','interrupted'].includes(event.error))setAudioError(true);};
  window.speechSynthesis.speak(utterance);
 }
 return <section className="wrap library" id="vocabulario"><div className="section-top"><div><p className="eyebrow section-label"><BookOpen size={16}/> BIBLIOTECA BILINGÜE</p><h2>Vocabulario y verbos</h2><p>{count} palabras y {verbs.length} verbos de uso común. Elige un tema y busca en español o en inglés.</p></div></div>
 <div className="library-tools"><div className="category-picker" role="group" aria-label="Temas de vocabulario">{categories.map(c=><button key={c} type="button" className={`button ${c===category?'lime':'outline'}`} aria-pressed={c===category} onClick={()=>{setCategory(c);setQuery('');setLimit(24);setAudioError(false);if('speechSynthesis' in window)window.speechSynthesis.cancel();}}>{c}</button>)}</div><label className="search"><Search size={18}/><input aria-label="Buscar vocabulario y verbos" placeholder={category==='Verbos'?'Ej. comer, went, will eat':'Buscar en este tema'} value={query} onChange={e=>{setQuery(e.target.value);setLimit(24);}}/></label></div>
 {audioError && <p className="audio-error" role="status">Tu navegador no pudo leer esta palabra. Los ejemplos de las lecciones tienen audio grabado.</p>}
 {category==='Verbos' && <div className="verb-guide"><p><strong>Presente:</strong> hábitos, como <i lang="en">I eat</i> (como). La segunda forma se usa con <i lang="en">he, she, it</i>: <i lang="en">she eats</i>.</p><p><strong>Pasado:</strong> algo que ya ocurrió, como <i lang="en">I ate</i> (comí). Con <i lang="en">read</i>, la escritura no cambia, pero en pasado suena como <i lang="en">red</i>.</p><p><strong>Futuro:</strong> algo que ocurrirá, como <i lang="en">I will eat</i> (comeré). La forma con <i lang="en">will</i> es igual para todas las personas.</p></div>}
 {size===0 ? <p className="empty" role="status">No encontramos resultados en {category.toLowerCase()}.</p> : category==='Verbos' ? <div className="verbs-table" tabIndex={0} role="region" aria-label="Tabla de verbos, deslizable en el celular"><table><thead><tr><th>Español</th><th>Presente simple</th><th>Pasado simple</th><th>Futuro con <i lang="en">will</i></th></tr></thead><tbody>{filteredVerbs.slice(0,limit).map(([base,present,past,es])=><tr key={base}><th scope="row">{es}</th><td lang="en-US">{present}</td><td lang="en-US">{past}</td><td lang="en-US">will {base}</td></tr>)}</tbody></table></div> : <ul className="words-grid">{words.slice(0,limit).map(([en,es])=><li key={en}><div><strong lang="en-US">{en}</strong><span>{es}</span></div><button type="button" className="icon-button listen-icon" onClick={()=>speak(en)} aria-label={`Escuchar: ${en}`}><Volume2 size={17}/></button></li>)}</ul>}
 {size>0 && <div className="library-footer"><span>Mostrando {Math.min(size,limit)} de {size}</span>{size>limit && <button type="button" className="button outline" onClick={()=>setLimit(limit+24)}>Ver más</button>}</div>}
 </section>;
}
