import{StrictMode,useEffect,useState}from"react";
import{createRoot}from"react-dom/client";
import{Menu,X}from"lucide-react";
import{pt}from"./locales/pt";import{en}from"./locales/en";import{es}from"./locales/es";
import{Home,Research,Experiments,Observatory,About}from"./pages";
import"./index.css";
const dicts={"pt-BR":pt,en,es};type Lang=keyof typeof dicts;
const pages={home:Home,research:Research,experiments:Experiments,observatory:Observatory,about:About};type Route=keyof typeof pages;
const read=():Route=>{const h=location.hash.replace("#/","");return h in pages?h as Route:"home"};
const saved=():Lang=>{try{const l=localStorage.getItem("lang");if(l&&l in dicts)return l as Lang}catch{}return"pt-BR"};
function App(){
const[route,setRoute]=useState(read),[lang,setLang]=useState(saved),[open,setOpen]=useState(false);
useEffect(()=>{const f=()=>{setRoute(read());setOpen(false);scrollTo(0,0)};addEventListener("hashchange",f);return()=>removeEventListener("hashchange",f)},[]);
useEffect(()=>{document.documentElement.lang=lang;try{localStorage.setItem("lang",lang)}catch{}},[lang]);
const t=dicts[lang],Page=pages[route];
return(<div className="mx-auto max-w-6xl px-5">
<header className="flex flex-wrap items-center justify-between gap-4 border-b border-line py-5">
<a href="#/home" className="font-serif text-xl">HumanAI Lab</a>
<div className="flex items-center gap-3"><select aria-label="Idioma / Language" value={lang} onChange={e=>setLang(e.target.value as Lang)} className="border border-line bg-ink p-1 text-sm"><option value="pt-BR">Português</option><option value="en">English</option><option value="es">Español</option></select>
<button className="md:hidden" aria-label="Menu" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></div>
<nav className={`${open?"flex":"hidden"} w-full flex-col gap-4 md:flex md:flex-row`}>{(Object.keys(pages) as Route[]).map(r=><a key={r} href={`#/${r}`} aria-current={r===route?"page":undefined} className={r===route?"text-electric":"text-muted hover:text-paper"}>{t.nav[r]}</a>)}</nav></header>
<main><Page t={t}/></main>
<footer className="mt-10 border-t border-line py-8 text-sm text-muted">HumanAI Lab. {t.tagline}.</footer></div>)}
createRoot(document.getElementById("root")!).render(<StrictMode><App/></StrictMode>);
