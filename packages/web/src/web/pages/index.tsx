import { useEffect, useState } from 'react';
import { ArrowDown, ArrowRight, BookOpen, Check, Clock3, Headphones, MapPin, Menu, Route, Search, TrendingUp, Languages, X } from 'lucide-react';
import { lessons } from '../lib/course';
import { LessonPanel, Listen } from '../components/lesson-panel';
import { VocabularyLibrary } from '../components/vocabulary-library';
import { Translator } from '../components/translator';

const KEY = 'ingles-en-ruta-basico-v1';
function readProgress(): number[] {
  try {const value: unknown = JSON.parse(localStorage.getItem(KEY) ?? '[]'); return Array.isArray(value) ? [...new Set(value.filter((id): id is number => typeof id==='number' && lessons.some(l=>l.id===id)))] : [];} catch {return [];}
}
const normalize = (s:string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const phrases = lessons.flatMap(l=>l.phrases.map((p,index)=>({...p,index,lesson:l.id,category:l.category})));
function Brand() {return <a className="brand" href="#inicio"><img src="/images/route-mark.svg" alt="" width="37" height="37"/><span>Inglés <strong>en Ruta</strong></span></a>;}

export default function Index() {
  const [done,setDone] = useState(readProgress);
  const [active,setActive] = useState<number|null>(null);
  const [menu,setMenu] = useState(false);
  const [search,setSearch] = useState('');
  const [expanded,setExpanded] = useState(false);
  const next = lessons.find(l=>!done.includes(l.id));
  const current = lessons.find(l=>l.id===active);
  const progress = Math.round(done.length / lessons.length * 100);
  const term=normalize(search.trim());
  const filtered=term ? phrases.filter(p=>normalize(`${p.en} ${p.es} ${p.category}`).includes(term)) : expanded ? phrases : phrases.slice(0,4);
  useEffect(()=>{try {localStorage.setItem(KEY,JSON.stringify(done));} catch { /* browsing storage unavailable */ }},[done]);
  function start() {setActive(next?.id ?? 1);setMenu(false);}
  return <>
    <div className="dark-shell" id="inicio">
      <header className="topbar"><div className="wrap nav-inner"><Brand/><button className="icon-button nav-toggle" aria-label={menu ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu ? <X/> : <Menu/>}</button><nav className={menu ? 'navigation open' : 'navigation'} aria-label="Navegación principal"><a className="home-link" href="#inicio" onClick={()=>setMenu(false)}>Inicio</a><a href="#ruta" onClick={()=>setMenu(false)}>Lecciones</a><a href="#frases" onClick={()=>setMenu(false)}>Frases útiles</a><a href="#vocabulario" onClick={()=>setMenu(false)}>Vocabulario</a><a href="#traductor" onClick={()=>setMenu(false)}>Traductor</a></nav><a className="button nav-progress" href="#progreso" onClick={()=>setMenu(false)}><TrendingUp size={17}/> Mi progreso</a></div></header>
      <section className="hero wrap" aria-labelledby="hero-title"><div className="hero-badge"><Languages size={16}/> INGLÉS DESDE CERO · NIVEL INICIAL</div><h1 id="hero-title">Aprende inglés,<br/><em>palabra por palabra.</em></h1><p>Entiende qué significa cada palabra, cuándo usarla y cómo decirla. Empieza con «the» y practica con ejercicios cortos.</p><div className="hero-actions"><button className="button lime" onClick={start}>{done.length ? (next ? 'Continuar mi ruta' : 'Repasar lecciones') : 'Empezar a aprender'} <ArrowRight size={18}/></button><a className="button hero-outline" href="#ruta">Ver lecciones <ArrowDown size={17}/></a></div></section>
      <div className="wrap"><div className="perks"><div><Clock3 size={17}/> Lecciones de 5 a 6 min</div><div><Headphones size={18}/> Audio en inglés</div><div><BookOpen size={17}/> Explicaciones en español</div></div></div>
    </div>
    <main>
      <section className="wrap route-section" id="ruta"><div className="section-top"><div><div className="eyebrow section-label"><Route size={16}/> TU MAPA DE APRENDIZAJE</div><h2>Tu ruta de aprendizaje</h2><p>Primero entiendes la regla, luego escuchas ejemplos y al final practicas.</p></div><span className="count"><MapPin size={17}/> {lessons.length} lecciones</span></div>
        <div className="lesson-grid">{lessons.map(l=><article className="lesson-card" key={l.id}><div className={`card-photo study-art study-art-${l.id}`}><span className="study-symbol" lang="en-US" aria-hidden="true">{l.symbol}</span><span className="stop">LECCIÓN {String(l.id).padStart(2,'0')}</span>{done.includes(l.id) && <span className="complete-badge"><Check size={15}/> Lista</span>}</div><div className="card-body"><div className="card-meta"><span>{l.category}</span><span><Clock3 size={14}/> {l.minutes} min</span></div><h3>{l.title}</h3><p>{l.description}</p><button className="card-action" onClick={()=>setActive(l.id)} aria-label={`${done.includes(l.id) ? 'Repasar' : 'Abrir lección'}: ${l.title}`}>{done.includes(l.id) ? 'Repasar lección' : 'Abrir lección'} <ArrowRight size={17}/></button></div></article>)}</div>
      </section>
      <section className="phrase-section" id="frases"><div className="wrap phrase-layout"><div><p className="eyebrow section-label"><Headphones size={16}/> ESCUCHA Y REPITE</p><h2>Frases útiles</h2><p>Busca ejemplos en español o inglés, escucha cómo se dicen y repítelos en voz alta.</p><label className="search"><Search size={19}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Ej. libro, teléfono, where" aria-label="Buscar frases"/>{search && <button className="icon-button" aria-label="Limpiar búsqueda" onClick={()=>setSearch('')}><X size={17}/></button>}</label></div><div className="phrase-list">{filtered.length ? filtered.map(p=><div className="phrase-row" key={`${p.lesson}-${p.index}`}><div><strong lang="en-US">{p.en}</strong><span>{p.es}</span></div><Listen phrase={p} lesson={p.lesson} index={p.index} compact/></div>) : <p className="empty">No encontramos frases. Prueba con otra palabra.</p>}{!term && <button className="card-action all-phrases" onClick={()=>setExpanded(!expanded)}>{expanded ? 'Mostrar menos frases' : `Ver las ${phrases.length} frases`} <ArrowDown size={16} style={expanded ? {transform:'rotate(180deg)'} : undefined}/></button>}</div></div></section>
      <VocabularyLibrary/>
      <Translator/>
      <section className="wrap progress-section" id="progreso"><div className="progress-panel"><div><p className="eyebrow section-label"><TrendingUp size={16}/> TU AVANCE</p><h2>Mi progreso</h2><p>{done.length === lessons.length ? '¡Completaste todas las lecciones!' : `${done.length} de ${lessons.length} lecciones completadas`}. Tu avance se guarda en este navegador.</p></div><div className="progress-side"><div className="progress-label"><span>Lecciones completadas</span><strong>{progress}%</strong></div><div className="progress-track" role="progressbar" aria-label="Lecciones completadas" aria-valuenow={progress}><span style={{width:`${progress}%`}}/></div><button className="button lime" onClick={start}>{next ? 'Seguir aprendiendo' : 'Repasar desde el inicio'}<ArrowRight size={17}/></button></div></div></section>
    </main>
    <footer><div className="wrap footer-inner"><Brand/><p>Inglés del día a día, explicado en español.</p><a href="#inicio">Volver arriba ↑</a></div></footer>
    {current && <LessonPanel key={current.id} lesson={current} onClose={()=>setActive(null)} onComplete={()=>setDone(prev=>prev.includes(current.id) ? prev : [...prev,current.id])} onNext={current.id<lessons.length ? ()=>setActive(current.id+1) : undefined}/>}
  </>;
}
