export interface AccessRecord{platform:string;plan:string;price:string;limit:string;country:string;updated:string;sourceUrl:string}
// Fictional sample records. Replace only with sourced data.
export const records:AccessRecord[]=[
{platform:"Exemplo A",plan:"Free",price:"R$ 0",limit:"20/dia",country:"BR",updated:"2026-12-22",sourceUrl:"https://example.org/a"},
{platform:"Exemplo B",plan:"Pro",price:"R$ 99/mês",limit:"500/dia",country:"BR",updated:"2026-12-22",sourceUrl:"https://example.org/b"}];
