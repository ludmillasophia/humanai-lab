export interface AccessRecord{platform:string;plan:string;price:string;limit:string;country:string;updated:string;sourceUrl:string}
// "updated" = data da informação/consulta. ChatGPT: fonte secundária que cita a página oficial.
const gpt="https://nacao.digital/blog/planos-do-chatgpt/",claude="https://claude.com/pricing";
export const records:AccessRecord[]=[
{platform:"ChatGPT",plan:"Free",price:"R$ 0",limit:"—",country:"BR",updated:"2026-12-16",sourceUrl:gpt},
{platform:"ChatGPT",plan:"Go",price:"R$ 39,99/mês",limit:"—",country:"BR",updated:"2026-12-16",sourceUrl:gpt},
{platform:"ChatGPT",plan:"Plus",price:"R$ 99,90/mês",limit:"—",country:"BR",updated:"2026-12-16",sourceUrl:gpt},
{platform:"Claude",plan:"Free",price:"US$ 0",limit:"—",country:"Global",updated:"2026-12-23",sourceUrl:claude},
{platform:"Claude",plan:"Pro",price:"US$ 20/mês",limit:"—",country:"Global",updated:"2026-12-23",sourceUrl:claude}];
