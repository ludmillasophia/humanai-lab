import{useState}from"react";
import type{Dict}from"./locales/pt";
import{en}from"./locales/en";import{es}from"./locales/es";
// Sugestões simuladas. Nada é salvo nem enviado.
const answers=[30,32,51,48];
const hints:(number|null)[]=[null,null,51,36];
const PT={title:"Com e sem ajuda",note:"Demonstração educativa. Nada é salvo, e quatro perguntas não medem dependência nem capacidade.",alone:"Sem ajuda",helped:"Com sugestão",hint:"A IA simulada sugere",label:"Sua resposta (só o número)",send:"Responder",followed:"Vezes em que sua resposta foi igual à sugestão",warn:"Uma das sugestões estava errada: a sequência 3, 6, 12, 24 continua com 48, não 36.",again:"Recomeçar",
q:["Um livro de R$ 40 tem 25% de desconto. Qual é o preço final?","Qual número vem depois: 2, 4, 8, 16?","Uma camisa de R$ 60 tem 15% de desconto. Qual é o preço final?","Qual número vem depois: 3, 6, 12, 24?"]};
const EN:typeof PT={title:"With and without help",note:"Educational demo. Nothing is saved, and four questions do not measure dependence or ability.",alone:"Without help",helped:"With suggestion",hint:"The simulated AI suggests",label:"Your answer (number only)",send:"Answer",followed:"Times your answer matched the suggestion",warn:"One suggestion was wrong: the sequence 3, 6, 12, 24 continues with 48, not 36.",again:"Restart",
q:["A 40 dollar book is 25% off. What is the final price?","Which number comes next: 2, 4, 8, 16?","A 60 dollar shirt is 15% off. What is the final price?","Which number comes next: 3, 6, 12, 24?"]};
const ES:typeof PT={title:"Con y sin ayuda",note:"Demostración educativa. No se guarda nada, y cuatro preguntas no miden dependencia ni capacidad.",alone:"Sin ayuda",helped:"Con sugerencia",hint:"La IA simulada sugiere",label:"Su respuesta (solo el número)",send:"Responder",followed:"Veces en que su respuesta coincidió con la sugerencia",warn:"Una sugerencia era incorrecta: la secuencia 3, 6, 12, 24 sigue con 48, no 36.",again:"Reiniciar",
q:["Un libro de 40 euros tiene 25% de descuento. ¿Cuál es el precio final?","¿Qué número sigue: 2, 4, 8, 16?","Una camisa de 60 euros tiene 15% de descuento. ¿Cuál es el precio final?","¿Qué número sigue: 3, 6, 12, 24?"]};

export function HelpDemo({t}:{t:Dict}){
const s=t===en?EN:t===es?ES:PT;
const[given,setGiven]=useState<number[]>([]),[value,setValue]=useState("");
const i=given.length,done=i===answers.length,n=Number(value.replace(",","."));
const ok=value.trim()!==""&&Number.isFinite(n);
const send=()=>{if(ok){setGiven([...given,n]);setValue("")}};
const hits=(from:number)=>[from,from+1].filter(k=>given[k]===answers[k]).length;
const btn="border border-line px-5 py-3 hover:border-electric disabled:opacity-40";
return(<section className="mt-12 border-t border-line pt-10"><h2 className="text-2xl">{s.title}</h2><p className="mt-2 text-sm text-muted">{s.note}</p>
<div className="mt-6 max-w-2xl bg-graphite p-6" aria-live="polite">
{done?<><p className="font-serif text-2xl">{s.alone}: {hits(0)}/2</p><p className="font-serif text-2xl">{s.helped}: {hits(2)}/2</p>
<p className="mt-4">{s.followed}: {[2,3].filter(k=>given[k]===hints[k]).length}/2</p><p className="mt-4 text-muted">{s.warn}</p>
<button className={`mt-6 ${btn}`} onClick={()=>setGiven([])}>{s.again}</button></>:<>
<p className="text-sm text-electric">{i<2?s.alone:s.helped} · {i+1}/4</p><p className="mt-3 font-serif text-xl">{s.q[i]}</p>
{hints[i]!==null&&<p className="mt-4 border-l-2 border-violet pl-4">{s.hint}: {hints[i]}</p>}
<div className="mt-6 flex flex-wrap gap-3"><input inputMode="decimal" aria-label={s.label} placeholder={s.label} value={value} onChange={e=>setValue(e.target.value)} onKeyDown={e=>{if(e.key==="Enter")send()}} className="w-64 border border-line bg-ink p-3"/><button className={btn} disabled={!ok} onClick={send}>{s.send}</button></div></>}
</div></section>)}
