import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Check, CircleCheck, Headphones, Lightbulb, Volume2, X } from 'lucide-react';
import type { Lesson, Phrase } from '../lib/course';

let player: HTMLAudioElement | undefined;
export function stopAudio() { player?.pause(); player = undefined; }
export function Listen({phrase, lesson, index, compact = false}: {phrase: Phrase; lesson: number; index: number; compact?: boolean}) {
  const [status, setStatus] = useState('');
  function play() {
    stopAudio();
    const audio = new Audio(`/audio/basico/${lesson}-${index+1}.mp3`);
    player = audio;
    setStatus('');
    audio.play().catch(() => {
      if (player === audio) setStatus('No se pudo reproducir el audio. Intenta de nuevo.');
    });
  }
  return <span className="listen-wrap"><button type="button" className={compact ? 'icon-button listen-icon' : 'button listen-button'} aria-label={`Escuchar: ${phrase.en}`} onClick={play}><Volume2 size={19} />{!compact && 'Escuchar'}</button>{status && <small className="audio-error" role="status">{status}</small>}</span>;
}

export function LessonPanel({lesson, onClose, onComplete, onNext}: {lesson:Lesson; onClose:()=>void; onComplete:()=>void; onNext?:()=>void}) {
  const modal = useRef<HTMLDialogElement>(null);
  const stageTitle = useRef<HTMLHeadingElement>(null);
  const first = useRef(true);
  const [step,setStep] = useState(-1);
  const [answer,setAnswer] = useState<number | null>(null);
  const [checked,setChecked] = useState(false);
  const review = lesson.phrases.length;
  const total = review + lesson.questions.length;
  const quiz = step >= review && step < total;
  const done = step >= total;
  const phrase = lesson.phrases[step];
  const question = lesson.questions[step-review];
  const right = checked && answer === question?.answer;
  useEffect(() => {
    const dialog = modal.current;
    dialog?.showModal();
    const old = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {dialog?.close(); document.body.style.overflow = old; stopAudio();};
  }, []);
  useEffect(() => { if (first.current) {first.current = false; return;} stageTitle.current?.focus(); }, [step]);
  function go(value: number) { stopAudio(); setAnswer(null); setChecked(false); setStep(value); if(value === total) onComplete(); }
  return <dialog ref={modal} className="lesson-dialog" aria-labelledby="lesson-name" onCancel={(e)=>{e.preventDefault();onClose();}} onClick={(e)=>{if(e.target===e.currentTarget) onClose();}}>
    <div className="dialog-inner">
      <header className="dialog-header"><span className="dialog-mark"><BookOpen size={19}/></span><div><p className="eyebrow">LECCIÓN {String(lesson.id).padStart(2,'0')}</p><h2 id="lesson-name">{lesson.title}</h2></div><button className="icon-button close-button" onClick={onClose} aria-label="Cerrar lección"><X size={22}/></button></header>
      <div className="dialog-track" role="progressbar" aria-label="Avance en la lección" aria-valuemin={0} aria-valuemax={total} aria-valuenow={Math.min(step + 1,total)}><span style={{width:`${Math.min((step+1)/total,1)*100}%`}}/></div>
      {done ? <div className="dialog-done"><div className="done-icon"><CircleCheck size={37}/></div><h3 tabIndex={-1} ref={stageTitle}>¡Lección completada!</h3><p>Ya puedes repasar el tema o seguir con la próxima lección.</p><div className="dialog-actions"><button className="button outline" onClick={()=>go(-1)}>Repasar</button><button className="button lime" onClick={onNext ?? onClose}>{onNext ? 'Siguiente lección' : 'Volver a mi ruta'}<ArrowRight size={17}/></button></div></div> : quiz && question ? <div className="quiz"><p className="eyebrow">PRÁCTICA · {step-review+1} DE {lesson.questions.length}</p><h3 tabIndex={-1} ref={stageTitle}>{question.prompt}</h3><div className="options" role="group" aria-label="Respuestas">{question.options.map((option,i)=><button key={option} className={`option ${answer === i ? 'selected' : ''} ${checked && answer === i ? right ? 'correct' : 'incorrect' : ''}`} aria-pressed={answer===i} disabled={right} onClick={()=>{setAnswer(i);setChecked(false);}}><span>{String.fromCharCode(65+i)}</span>{option}{right && answer===i && <Check size={20}/>}</button>)}</div><div className="quiz-feedback" aria-live="polite">{checked ? right ? `¡Correcto! ${question.why}` : 'Todavía no. Elige otra opción y vuelve a comprobar.' : ''}</div><div className="dialog-actions"><button className="button outline" onClick={()=>go(step-1)}><ArrowLeft size={17}/> Atrás</button>{right ? <button className="button lime" onClick={()=>go(step+1)}>{step+1===total ? 'Terminar lección' : 'Siguiente'}<ArrowRight size={17}/></button> : <button className="button lime" disabled={answer===null || checked} onClick={()=>setChecked(true)}>Comprobar</button>}</div></div> : step === -1 ? <div className="phrase-stage"><p className="eyebrow"><Lightbulb size={17}/> LA REGLA, EN ESPAÑOL</p><div className="rule-card"><h3 tabIndex={-1} ref={stageTitle}>¿Qué es y cuándo lo uso?</h3><p>{lesson.tip}</p></div><div className="dialog-actions rule-actions"><button className="button lime" onClick={()=>go(0)}>Ver ejemplos <ArrowRight size={17}/></button></div></div> : phrase && <div className="phrase-stage"><p className="eyebrow"><Headphones size={15}/> ESCUCHA Y REPITE · {step+1} DE {review}</p><div className="phrase-card"><h3 lang="en-US" tabIndex={-1} ref={stageTitle}>{phrase.en}</h3><p>{phrase.es}</p><div className="phrase-say">Suena parecido a: <strong>{phrase.say}</strong></div><Listen phrase={phrase} lesson={lesson.id} index={step}/></div><div className="lesson-tip"><Lightbulb size={19}/><p>{phrase.note}</p></div><div className="dialog-actions"><button className="button outline" onClick={()=>go(step-1)}><ArrowLeft size={17}/> Atrás</button><button className="button lime" onClick={()=>go(step+1)}>{step+1===review ? 'Ir a la práctica' : 'Siguiente frase'}<ArrowRight size={17}/></button></div></div>}
    </div>
  </dialog>;
}
