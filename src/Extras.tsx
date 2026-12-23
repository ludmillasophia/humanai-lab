import{useState}from"react";
import type{Dict}from"./locales/pt";
import{en}from"./locales/en";import{es}from"./locales/es";
const PT={lit:"Literatura",history:"História",historyText:"A primeira versão deste site foi publicada em dezembro de 2026.",
obs:"Preços de tabela consultados em fontes públicas, que podem mudar. Confira a fonte antes de decidir. Limites de uso ainda não foram registrados.",
title:"Antes e depois",note:"Demonstração educativa. Nada é salvo e três perguntas não medem capacidade.",expect:"Quantas das 3 questões você acha que vai acertar?",label:"Sua resposta",send:"Responder",expected:"Você esperava",got:"Você acertou",again:"Recomeçar",
q:["Quanto é 7 × 8?","Quanto é 120 dividido por 4, mais 6?","Um ônibus sai às 14h e a viagem dura 150 minutos. Em que hora ele chega? (formato 24h, só o número da hora)"],
papers:["Experimento de campo com cerca de mil estudantes de matemática: a IA sem proteções melhorou a prática, mas piorou o desempenho quando foi retirada; um tutor com salvaguardas reduziu esse efeito.","Pesquisa com 319 profissionais, baseada em autorrelato: mais confiança na IA se associou a menos pensamento crítico. É uma associação, não prova de causa.","Experimento com 199 pessoas: intervenções que obrigam a pensar reduziram a confiança excessiva na IA, mas foram menos bem avaliadas."]};
const EN:typeof PT={lit:"Literature",history:"History",historyText:"The first version of this site was published in December 2026.",
obs:"List prices taken from public sources and subject to change. Check the source. Usage limits are not yet recorded.",
title:"Before and after",note:"Educational demo. Nothing is saved and three questions do not measure ability.",expect:"How many of the 3 questions do you expect to get right?",label:"Your answer",send:"Answer",expected:"You expected",got:"You got",again:"Restart",
q:["What is 7 × 8?","What is 120 divided by 4, plus 6?","A bus leaves at 14:00 and the trip takes 150 minutes. In which hour (24h clock, number only) does it arrive?"],
papers:["Field experiment with about a thousand math students: unguarded AI improved practice but hurt performance once removed; a tutor with safeguards reduced the effect.","Self-report survey of 319 knowledge workers: higher confidence in AI was associated with less critical thinking. An association, not proof of cause.","Experiment with 199 people: interventions that force thinking reduced overreliance on AI, but were rated less favorably."]};
const ES:typeof PT={lit:"Literatura",history:"Historia",historyText:"La primera versión de este sitio se publicó en diciembre de 2026.",
obs:"Precios de lista tomados de fuentes públicas y sujetos a cambios. Revise la fuente. Los límites de uso aún no están registrados.",
title:"Antes y después",note:"Demostración educativa. No se guarda nada y tres preguntas no miden capacidad.",expect:"¿Cuántas de las 3 preguntas cree que acertará?",label:"Su respuesta",send:"Responder",expected:"Esperaba",got:"Acertó",again:"Reiniciar",
q:["¿Cuánto es 7 × 8?","¿Cuánto es 120 dividido por 4, más 6?","Un autobús sale a las 14:00 y el viaje dura 150 minutos. ¿En qué hora (formato 24h, solo el número) llega?"],
papers:["Experimento de campo con unos mil estudiantes de matemáticas: la IA sin protecciones mejoró la práctica, pero empeoró el desempeño al retirarla; un tutor con salvaguardas redujo el efecto.","Encuesta de autoinforme a 319 profesionales: más confianza en la IA se asoció con menos pensamiento crítico. Es una asociación, no prueba de causa.","Experimento con 199 personas: las intervenciones que obligan a pensar redujeron la confianza excesiva en la IA, pero fueron peor valoradas."]};
export const extra=(t:Dict)=>t===en?EN:t===es?ES:PT;

const refs=[
["Bastani, H., Bastani, O., Sungu, A., Ge, H., Kabakcı, Ö., & Mariman, R. (2025). Generative AI without guardrails can harm learning: Evidence from high school mathematics. PNAS, 122(26), e2422633122.","10.1073/pnas.2422633122"],
["Lee, H.-P., Sarkar, A., Tankelevitch, L., Drosos, I., Rintel, S., Banks, R., & Wilson, N. (2025). The impact of generative AI on critical thinking. CHI ’25, Article 1121.","10.1145/3706598.3713778"],
["Buçinca, Z., Malaya, M. B., & Gajos, K. Z. (2021). To trust or to think: Cognitive forcing functions can reduce overreliance on AI in AI-assisted decision-making. PACM HCI, 5(CSCW1), 188.","10.1145/3449287"]];
export const Literature=({t}:{t:Dict})=>(<ul className="space-y-6">{refs.map(([ref,doi],i)=><li key={doi}><p className="text-paper">{ref}</p><p className="mt-2 text-sm">{extra(t).papers[i]}</p><a className="break-all text-sm text-electric underline" href={`https://doi.org/${doi}`} target="_blank" rel="noreferrer">doi.org/{doi}</a></li>)}</ul>);

const answers=[56,36,16];
export function AfterDemo({t}:{t:Dict}){
const s=extra(t);const[given,setGiven]=useState<number[]>([]),[value,setValue]=useState("");
const i=given.length,done=i===4,n=Number(value);
const ok=value.trim()!==""&&Number.isInteger(n)&&(i>0||(n>=0&&n<=3));
const send=()=>{if(ok){setGiven([...given,n]);setValue("")}};
const btn="border border-line px-5 py-3 hover:border-electric disabled:opacity-40";
return(<section className="mt-12 border-t border-line pt-10"><h2 className="text-2xl">{s.title}</h2><p className="mt-2 text-sm text-muted">{s.note}</p>
<div className="mt-6 max-w-2xl bg-graphite p-6" aria-live="polite">
{done?<><p className="font-serif text-2xl">{s.expected}: {given[0]}/3</p><p className="font-serif text-2xl">{s.got}: {answers.filter((a,k)=>given[k+1]===a).length}/3</p><button className={`mt-6 ${btn}`} onClick={()=>setGiven([])}>{s.again}</button></>:<>
<p className="font-serif text-xl">{i===0?s.expect:s.q[i-1]}</p>
<div className="mt-6 flex flex-wrap gap-3"><input inputMode="numeric" aria-label={s.label} placeholder={s.label} value={value} onChange={e=>setValue(e.target.value)} onKeyDown={e=>{if(e.key==="Enter")send()}} className="w-48 border border-line bg-ink p-3"/><button className={btn} disabled={!ok} onClick={send}>{s.send}</button></div></>}
</div></section>)}
