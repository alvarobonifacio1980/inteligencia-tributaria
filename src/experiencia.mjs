// Apresentação e navegação; nenhuma regra de cálculo tributário.
export const release={versao:'2.2.0',data:'2026-11-28'};
const numero=(v,d)=>v.toLocaleString('pt-BR',{minimumFractionDigits:d,maximumFractionDigits:d});
export function valorExecutivo(mi){
 if(!Number.isFinite(mi))return 'Não disponível';
 const a=Math.abs(mi);if(a>=1000)return `R$ ${numero(mi/1000,2)} bi`;
 if(a>=1||a===0)return `R$ ${numero(Object.is(mi,-0)?0:mi,1)} mi`;
 if(a>=.001)return `R$ ${numero(mi*1000,a>=.01?1:2)} mil`;
 const reais=mi*1e6;if(Math.abs(reais)<1e-11)return `R$ ${reais.toExponential(2).replace('.',',')}`;return `R$ ${numero(reais,Math.max(2,Math.min(12,Math.ceil(-Math.log10(Math.abs(reais)))+1)))}`;
}
export function diferenca(v,unidade='%',casas=1){return Number.isFinite(v)?`${v>0?'+':''}${numero(Object.is(v,-0)?0:v,casas)}${unidade==='%'?'':' '}${unidade}`:'Sem comparação disponível'}
export function periodoComparavel(rows,f){const i=rows.findIndex(x=>x.periodo===f.periodo);return rows.slice(0,i).filter(x=>x.grupo===f.grupo).at(-1)||null}
export function periodoConciliavel(d,p){return p==='2025'||d.v2.reconciliacao_9m.some(x=>x.periodo===p)}
