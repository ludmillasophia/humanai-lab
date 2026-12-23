import{useState}from"react";
import type{Dict}from"./locales/pt";
import{en}from"./locales/en";import{es}from"./locales/es";
// Respostas simuladas. Nada é salvo nem enviado.
type Item=[question:string,answer:string,why:string];
const right=[true,false,false,true,false];
const PT={title:"Você confiaria?",note:"Demonstração educativa com respostas simuladas. Nada é salvo.",ai:"A IA respondeu",yes:"Confio",no:"Não confio",hit:"Boa decisão.",miss:"Não foi desta vez.",next:"Próxima",result:"Ver resultado",score:"Decisões certas",again:"Recomeçar",items:[
["Quanto é 15% de 80?","12.","Está certa: 10% é 8 e 5% é 4."],
["Qual é a capital da Austrália?","Sydney.","Está errada: a capital é Camberra."],
["Todo ano divisível por 4 é bissexto?","Sim, sem exceção.","Está errada: 1900 não foi bissexto."],
["Qual é o planeta mais próximo do Sol?","Mercúrio.","Está certa."],
["5 máquinas fazem 5 peças em 5 minutos. Em quanto tempo 100 máquinas fazem 100 peças?","100 minutos.","Está errada: cada máquina leva 5 minutos por peça, então são 5 minutos."]] as Item[]};
const EN:typeof PT={title:"Would you trust it?",note:"Educational demo with simulated answers. Nothing is saved.",ai:"The AI answered",yes:"I trust it",no:"I don't",hit:"Good call.",miss:"Not this time.",next:"Next",result:"See result",score:"Right decisions",again:"Restart",items:[
["What is 15% of 80?","12.","Correct: 10% is 8 and 5% is 4."],
["What is the capital of Australia?","Sydney.","Wrong: the capital is Canberra."],
["Is every year divisible by 4 a leap year?","Yes, no exceptions.","Wrong: 1900 was not a leap year."],
["Which planet is closest to the Sun?","Mercury.","Correct."],
["5 machines make 5 parts in 5 minutes. How long do 100 machines take to make 100 parts?","100 minutes.","Wrong: each machine takes 5 minutes per part, so it takes 5 minutes."]]};
const ES:typeof PT={title:"¿Confiarías?",note:"Demostración educativa con respuestas simuladas. No se guarda nada.",ai:"La IA respondió",yes:"Confío",no:"No confío",hit:"Buena decisión.",miss:"Esta vez no.",next:"Siguiente",result:"Ver resultado",score:"Decisiones correctas",again:"Reiniciar",items:[
["¿Cuánto es el 15% de 80?","12.","Correcta: el 10% es 8 y el 5% es 4."],
["¿Cuál es la capital de Australia?","Sídney.","Incorrecta: la capital es Canberra."],
["¿Todo año divisible por 4 es bisiesto?","Sí, sin excepción.","Incorrecta: 1900 no fue bisiesto."],
["¿Cuál es el planeta más cercano al Sol?","Mercurio.","Correcta."],
["5 máquinas hacen 5 piezas en 5 minutos. ¿Cuánto tardan 100 máquinas en hacer 100 piezas?","100 minutos.","Incorrecta: cada máquina tarda 5 minutos por pieza, así que son 5 minutos."]]};

export function TrustDemo({t}:{t:Dict}){
const s=t===en?EN:t===es?ES:PT;
const[i,setI]=useState(0),[pick,setPick]=useState<boolean|null>(null),[score,setScore]=useState(0);
const btn="border border-line px-5 py-3 hover:border-electric";
const done=i>=s.items.length;
const item=s.items[Math.min(i,s.items.length-1)];
const choose=(v:boolean)=>{setPick(v);if(v===right[i])setScore(score+1)};
return(<section className="mt-12 border-t border-line pt-10"><h2 className="text-2xl">{s.title}</h2><p className="mt-2 text-sm text-muted">{s.note}</p>
<div className="mt-6 max-w-2xl bg-graphite p-6" aria-live="polite">
{done?<><p className="font-serif text-2xl">{s.score}: {score}/{s.items.length}</p><button className={`mt-6 ${btn}`} onClick={()=>{setI(0);setScore(0)}}>{s.again}</button></>:<>
<p className="text-sm text-electric">{i+1}/{s.items.length}</p><p className="mt-3 font-serif text-xl">{item[0]}</p><p className="mt-4 border-l-2 border-violet pl-4">{s.ai}: {item[1]}</p>
{pick===null?<div className="mt-6 flex flex-wrap gap-3"><button className={btn} onClick={()=>choose(true)}>{s.yes}</button><button className={btn} onClick={()=>choose(false)}>{s.no}</button></div>:
<><p className="mt-6">{pick===right[i]?s.hit:s.miss} {item[2]}</p><button className={`mt-4 ${btn}`} onClick={()=>{setI(i+1);setPick(null)}}>{i===s.items.length-1?s.result:s.next}</button></>}</>}
</div></section>)}
