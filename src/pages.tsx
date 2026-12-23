import{useState,type ReactNode}from"react";
import type{Dict}from"./locales/pt";
import{records}from"./data";
import{AfterDemo,Literature,extra}from"./Extras";
import{TrustDemo}from"./TrustDemo";
import{HelpDemo}from"./HelpDemo";
type P={t:Dict};
const Section=({title,children}:{title:string;children:ReactNode})=>(
<section className="grid gap-4 border-t border-line py-10 md:grid-cols-[1fr_2fr]"><h2 className="text-2xl">{title}</h2><div className="max-w-prose leading-relaxed text-muted">{children}</div></section>);
const List=({items}:{items:string[]})=><ul className="space-y-3">{items.map(i=><li key={i} className="border-l-2 border-violet pl-4">{i}</li>)}</ul>;
const Title=({children}:{children:ReactNode})=><h1 className="max-w-3xl py-12 text-4xl md:text-5xl">{children}</h1>;

function Stages({t}:P){const[n,set]=useState(0);return(<>
<div className="flex flex-wrap gap-2">{t.stages.map(([name],i)=><button key={name} aria-pressed={i===n} onClick={()=>set(i)} className={`border px-3 py-2 text-sm ${i===n?"border-electric bg-violet text-paper":"border-line"}`}>{i+1}. {name}</button>)}</div>
<p aria-live="polite" className="mt-6 bg-graphite p-6 font-serif text-xl text-paper">{t.step} {n+1}: {t.stages[n][1]}</p></>)}

const Card=({href,title,text}:{href:string;title:string;text:string})=>(
<a href={href} className="block border border-line bg-graphite p-6 transition-colors hover:border-electric"><h3 className="text-xl">{title}</h3><p className="mt-3 text-sm leading-relaxed text-muted">{text}</p></a>);

export const Home=({t}:P)=>(<>
<div className="grid items-center gap-12 py-12 md:py-20 lg:grid-cols-[3fr_2fr]">
<div><p className="text-electric">{t.tagline}</p>
<h1 className="mt-5 text-3xl leading-tight md:text-4xl">{t.question}</h1>
<p className="mt-6 max-w-xl text-muted">{t.intro}</p>
<div className="mt-8 flex flex-wrap gap-4"><a href="#/research" className="bg-electric px-5 py-3 font-medium text-ink">{t.explore}</a><a href="#/experiments" className="border border-line px-5 py-3">{t.how}</a></div></div>
<div className="border border-line bg-graphite p-6"><h2 className="text-xl">{t.method}</h2>
<ol className="mt-5 space-y-4">{t.stages.map(([name,text],i)=><li key={name} className="flex gap-4"><span className="font-serif text-electric">{i+1}</span><div><p>{name}</p><p className="text-sm text-muted">{text}</p></div></li>)}</ol></div></div>
<div className="grid gap-4 pb-10 md:grid-cols-3">
<Card href="#/research" title={t.program} text={t.programText}/>
<Card href="#/experiments" title={t.nav.experiments} text={t.demo}/>
<Card href="#/observatory" title={t.nav.observatory} text={extra(t).obs}/></div>
<Section title={t.pubs}>{t.noPubs}</Section></>);

export const Research=({t}:P)=>(<><Title>{t.nav.research}</Title>
<Section title={t.program}>{t.programText}</Section><Section title={t.hyp}><List items={t.hyps}/></Section>
<Section title={t.method}><List items={t.stages.map(([a,b])=>`${a}: ${b}`)}/><p className="mt-6">{t.limits}</p></Section>
<Section title={t.areas}><List items={t.areaList}/></Section><Section title={extra(t).lit}><Literature t={t}/></Section><Section title={t.pubs}>{t.noPubs}</Section></>);

export const Experiments=({t}:P)=>(<><Title>{t.program}</Title><p className="mb-8 text-muted">{t.demo}</p><Stages t={t}/><p className="mt-8 max-w-prose text-muted">{t.limits}</p><TrustDemo t={t}/><HelpDemo t={t}/><AfterDemo t={t}/></>);

export function Observatory({t}:P){const[q,set]=useState("");const rows=records.filter(r=>`${r.platform} ${r.plan}`.toLowerCase().includes(q.toLowerCase()));return(<>
<Title>{t.nav.observatory}</Title><p className="mb-6 border border-electric p-4">{extra(t).obs}</p>
<input value={q} onChange={e=>set(e.target.value)} placeholder={t.search} aria-label={t.search} className="w-full max-w-sm border border-line bg-graphite p-3"/>
<div className="mt-6 overflow-x-auto"><table className="w-full min-w-[640px] text-left text-sm"><thead><tr>{t.cols.map(c=><th key={c} className="border-b border-line p-3 font-medium">{c}</th>)}</tr></thead>
<tbody>{rows.map(r=><tr key={r.platform+r.plan} className="border-b border-line text-muted">{[r.platform,r.plan,r.price,r.limit,r.country,r.updated].map((v,i)=><td key={i} className="p-3">{v}</td>)}<td className="p-3"><a className="text-electric underline" href={r.sourceUrl} target="_blank" rel="noreferrer">{t.source}</a></td></tr>)}</tbody></table></div>
{!rows.length&&<p className="mt-4">{t.none}</p>}</>)}

export const About=({t}:P)=>(<><Title>{t.nav.about}</Title><Section title={t.mission}>{t.missionText}</Section><Section title={t.vision}>{t.visionText}</Section><Section title={t.principles}><List items={t.principleList}/></Section><Section title={extra(t).history}>{extra(t).historyText}</Section><Section title={t.team}>{t.teamText}</Section></>);
