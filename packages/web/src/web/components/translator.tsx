import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowRightLeft, Copy, Languages, RotateCcw, Volume2 } from 'lucide-react';
import { stopAudio } from './lesson-panel';

type Language = 'es'|'en';
const label = {es:'Español',en:'Inglés'};
export function Translator(){
 const [from,setFrom]=useState<Language>('es');
 const [source,setSource]=useState('');
 const [result,setResult]=useState('');
 const [busy,setBusy]=useState(false);
 const [status,setStatus]=useState('');
 const worker=useRef<Worker|null>(null);
 const sourceField=useRef<HTMLTextAreaElement>(null);
 const resultField=useRef<HTMLTextAreaElement>(null);
 const to=from==='es'?'en':'es';
 useEffect(()=>()=>worker.current?.terminate(),[]);
 function translate(){
  if(!source.trim()||busy)return;
  setBusy(true);setResult('');setStatus('Preparando la traducción…');
  try {
   if(!worker.current){
    const created=new Worker(new URL('../lib/translation.worker.ts',import.meta.url),{type:'module'});
    worker.current=created;
    created.onmessage=({data})=>{
     if(data.type==='status'){setStatus(data.text);return;}
     setBusy(false);
     if(data.type==='result'){setResult(data.text);setStatus('Traducción lista.');}
     else setStatus('No se pudo traducir. Comprueba tu conexión e inténtalo de nuevo.');
    };
    created.onerror=()=>{created.terminate();worker.current=null;setBusy(false);setStatus('No se pudo iniciar el traductor en este navegador. Prueba en una versión actualizada.');};
   }
   worker.current.postMessage({text:source.trim(),from});
  }catch{setBusy(false);setStatus('No se pudo iniciar el traductor. Inténtalo de nuevo.');}
 }
 function reset(){if(busy){worker.current?.terminate();worker.current=null;setBusy(false);}setSource('');setResult('');setStatus('');sourceField.current?.focus();}
 function swap(){setFrom(to); if(result){setSource(result);setResult(source);}setStatus('');}
 async function copy(){try {await navigator.clipboard.writeText(result);setStatus('Traducción copiada.');}catch {resultField.current?.focus();resultField.current?.select();setStatus('Texto seleccionado. Usa la opción Copiar de tu dispositivo.');}}
 function speak(){if(!('speechSynthesis' in window)){setStatus('Tu navegador no tiene lectura en voz alta.');return;} stopAudio();window.speechSynthesis.cancel();const speech=new SpeechSynthesisUtterance(result);speech.lang=to==='en'?'en-US':'es-CO';speech.rate=.85;speech.onerror=(e)=>{if(e.error!=='canceled'&&e.error!=='interrupted')setStatus('No se pudo leer en voz alta.');};window.speechSynthesis.speak(speech);}
 return <section className="translator-section" id="traductor"><div className="wrap"><div className="section-top"><div><p className="eyebrow section-label"><Languages size={16}/> HERRAMIENTA DE PRÁCTICA</p><h2>Traductor español ↔ inglés</h2><p>Traduce palabras, frases o textos sin cuenta ni cupo diario. La primera vez en cada idioma se descargan unos 110 MB; luego el texto se procesa en tu dispositivo.</p></div></div>
 <form className="translator-box" onSubmit={e=>{e.preventDefault();translate();}}><div className="translator-controls"><span>{label[from]}</span><button className="icon-button translator-swap" aria-label="Intercambiar idiomas" type="button" onClick={swap} disabled={busy}><ArrowRightLeft size={19}/></button><span>{label[to]}</span></div><div className="translator-panels"><textarea ref={sourceField} aria-label={`Texto en ${label[from]}`} value={source} onChange={e=>{setSource(e.target.value);setResult('');setStatus('');}} onKeyDown={e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();translate();}}} placeholder="Escribe o pega tu texto aquí…" disabled={busy} spellCheck lang={from}/><textarea ref={resultField} aria-label={`Traducción al ${label[to]}`} value={result} placeholder="Aquí aparecerá la traducción…" readOnly lang={to}/></div><div className="translator-actions"><div><button className="button lime" type="submit" disabled={busy||!source.trim()}>{busy?'Traduciendo…':'Traducir'}<ArrowRight size={17}/></button><button className="button outline" type="button" onClick={reset}><RotateCcw size={16}/>{busy?'Cancelar':'Limpiar'}</button></div><div><button className="icon-button" type="button" aria-label="Escuchar traducción" onClick={speak} disabled={!result}><Volume2 size={19}/></button><button className="icon-button" type="button" aria-label="Copiar traducción" onClick={copy} disabled={!result}><Copy size={18}/></button></div></div><p role="status" className="translator-status">{status}</p></form></div></section>;
}
