import { env, pipeline, type TranslationPipeline } from '@huggingface/transformers';

env.allowLocalModels = false;
if(env.backends.onnx.wasm) env.backends.onnx.wasm.numThreads = 1;
const worker = self;
let direction = '';
let model: TranslationPipeline | undefined;

function chunks(text: string, from: 'es'|'en') {
 const parts = new Intl.Segmenter(from,{granularity:'sentence'}).segment(text);
 const result:string[] = []; let pending = '';
 for (const {segment} of parts) {
  if(pending && pending.length+segment.length > 360){result.push(pending.trim());pending='';}
  if(segment.length <= 360){pending+=segment;continue;}
  for(const word of segment.trim().split(/\s+/u)) {
   if(pending.length+word.length+1>360 && pending){result.push(pending.trim());pending='';}
   if(word.length>360){for(let i=0;i<word.length;i+=360)result.push(word.slice(i,i+360));}
   else pending+=(pending?' ':'')+word;
  }
 }
 if(pending.trim()) result.push(pending.trim());
 return result;
}

worker.onmessage = async ({data}:MessageEvent<{text:string;from:'es'|'en'}>) => {
 const {text,from}=data;
 try {
  if(!model || direction!==from){
   worker.postMessage({type:'status',text:'Preparando el modelo. La primera descarga puede tardar unos minutos…'});
   if(model) await model.dispose();
   model=undefined;
   model=await pipeline('translation',from==='es'?'Xenova/opus-mt-es-en':'Xenova/opus-mt-en-es',{device:'wasm',dtype:'q8'});
   direction=from;
  }
  const lines=text.split(/\r?\n/u);
  const segments=lines.map(line=>chunks(line,from));
  const total=segments.reduce((n,line)=>n+line.length,0);
  let completed=0;
  const response:string[]=[];
  for(const line of segments){
   const translated:string[]=[];
   for(const segment of line){
    worker.postMessage({type:'status',text:total===1?'Traduciendo…':`Traduciendo parte ${completed+1} de ${total}…`});
    const out=await model(segment,{max_new_tokens:512});
    const result=Array.isArray(out[0]) ? out[0][0] : out[0];
    if(!result?.translation_text) throw new Error('Empty translation');
    translated.push(result.translation_text.trim()); completed++;
   }
   response.push(translated.join(' '));
  }
  worker.postMessage({type:'result',text:response.join('\n')});
 }catch(error){ console.error('Translation failed',error); worker.postMessage({type:'error'}); }
};
