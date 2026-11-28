// Leituras descritivas de apresentação. Não altera regras ou motores tributários.
import{aliquota,variacao}from'./modelo.mjs';
import{diferenca,valorExecutivo,periodoComparavel}from'./experiencia.mjs';
export const tributos=[['ICMS','icms'],['PIS/Cofins','pis'],['IR retido','irrf'],['Outros','outros']];
export const seta=v=>!Number.isFinite(v)?'':v>0?'↑':v<0?'↓':'↔';
export const moedaComSinal=v=>Number.isFinite(v)?`${v>0?'+':''}${valorExecutivo(v)}`:'Não disponível';
export function intervaloCredito(atual,chave,valor){
 if(chave==='fim')return {...atual,fim:valor,inicio:valor===0||(atual.inicio===null&&atual.fim>0)?null:(Number.isInteger(atual.inicio)&&atual.inicio<valor?atual.inicio:valor-1)};
 return {...atual,[chave]:valor};
}
export function leituraCreditos(rows,fim,inicio=fim-1,universo='Todos'){
 const b=rows[fim],a=Number.isInteger(inicio)&&inicio>=0&&inicio<fim?rows[inicio]:null;
 if(!b)return {b:null,a:null,insight:'Saldo não disponível.'};
 const itens=tributos.map(([nome,k])=>({nome,k,valor:b[k],participacao:b.total!==0?b[k]/b.total*100:null,delta:a?b[k]-a[k]:null}));
 const escolhidos=itens.filter(x=>universo==='Todos'||x.nome===universo),total=escolhidos.reduce((s,x)=>s+x.valor,0),inicial=a?escolhidos.reduce((s,x)=>s+a[x.k],0):null,delta=a?total-inicial:null;
 const maior=a?[...escolhidos].sort((x,y)=>delta===0?Math.abs(y.delta)-Math.abs(x.delta):(y.delta-x.delta)*Math.sign(delta))[0]:[...escolhidos].sort((x,y)=>y.valor-x.valor)[0];
 let insight=!a?`${maior.nome} concentra ${valorExecutivo(maior.valor)} do saldo; ${fim===0?'sem posição anterior disponível':'sem posição anterior selecionada'}.`:delta===0?`Variação líquida nula. ${maior.nome}: ${moedaComSinal(maior.delta)}; movimentos podem se compensar.`:`${maior.nome}: ${moedaComSinal(maior.delta)}, maior contribuição observada para ${delta>0?'o aumento':'a redução'}.`;
 const misto=a&&escolhidos.some(x=>x.delta<0)&&escolhidos.some(x=>x.delta>0);
 return{a,b,itens,escolhidos,total,inicial,delta,percentual:a?variacao(total,inicial):null,maior,misto,insight};
}
export function ajustesPeriodo(d,periodo){
 if(periodo==='2025')return{nominal:d.reconciliacao.nominal/1000,ajustes:Object.fromEntries(Object.entries(d.reconciliacao.ajustes).map(([k,v])=>[k,v/1000]))};
 return d.v2.reconciliacao_9m.find(x=>x.periodo===periodo)||null;
}
export function leituraFiscal(d,periodo){
 const f=d.financeiro.find(x=>x.periodo===periodo);if(!f)return{f:null,insight:'Período não disponível.'};
 const anterior=periodoComparavel(d.financeiro,f),taxa=aliquota(f),anteriorTaxa=aliquota(anterior),delta=taxa!==null&&anteriorTaxa!==null?taxa-anteriorTaxa:null;
 const ajustes=ajustesPeriodo(d,periodo),ajustesAntes=anterior?ajustesPeriodo(d,anterior.periodo):null;
 let insight=taxa===null?'LAIR não positivo ou base ausente: alíquota não aplicável.':anterior?`LAIR ${diferenca(variacao(f.lair,anterior.lair))}; IR/CS ${diferenca(variacao(f.ir,anterior.ir))}.`: 'Investigar a composição da despesa.';
 if(ajustes&&ajustesAntes){const agora=Object.values(ajustes.ajustes).reduce((s,v)=>s+v,0),antes=Object.values(ajustesAntes.ajustes).reduce((s,v)=>s+v,0);insight+=` Ajustes líquidos de magnitude ${Math.abs(agora)<Math.abs(antes)?'menor':Math.abs(agora)>Math.abs(antes)?'maior':'igual'}.`}
 if(!ajustes)insight+=' Reconciliação detalhada indisponível.';
 return{f,anterior,taxa,delta,ajustes,insight,serie:d.financeiro.filter(x=>x.grupo===f.grupo)};
}
export function leituraDip(d,ano='Todos'){
 const anos=Object.keys(d.v2.totais_dip).map(Number).sort((a,b)=>a-b),serie=anos.map(a=>({ano:a,total:d.v2.totais_dip[a]/1e6})),total=anos.reduce((s,a)=>s+d.v2.totais_dip[a],0)/1e6,selecionado=ano==='Todos'?null:serie.find(x=>String(x.ano)===String(ano));
 if(ano!=='Todos'&&!selecionado)return{valor:null,serie,insight:'Exercício não disponível.'};
 const maiorAno=[...serie].sort((a,b)=>b.total-a.total)[0],classes=selecionado?d.v2.dip.filter(x=>x.ano===selecionado.ano&&x.valor_reais!==null):[],maiorClasse=[...classes].sort((a,b)=>b.valor_reais-a.valor_reais)[0];
 return{serie,total,valor:selecionado?.total??total,horizonte:`${anos[0]}–${anos.at(-1)}`,participacao:selecionado?selecionado.total/total*100:null,insight:selecionado?`${maiorClasse.classe}: ${valorExecutivo(maiorClasse.valor_reais/1e6)}, maior classe prevista no exercício.`:`${maiorAno.ano} concentra ${diferenca(maiorAno.total/total*100,'%',1).replace('+','')} do plano, o maior volume anual previsto.`};
}
// Números antes exportáveis na capa seguem disponíveis no contexto analítico.
export function registrosSintese(d,periodo,indice,ano){
 const f=d.financeiro.find(x=>x.periodo===periodo),a=periodoComparavel(d.financeiro,f),c=leituraCreditos(d.creditos,indice),dip=leituraDip(d,ano),r=[];
 const add=(data,n,v,u,nat,fonte,local)=>r.push([data,n,v,u,nat,fonte,local]);
 for(const k of ['bruta','impostos','liquida','lair','ir'])add(f.periodo,k,f[k],'R$ mi','Real',f.fonte,'DRE consolidada');
 add(f.periodo,'Tributos sobre receita bruta',f.bruta?f.impostos/f.bruta*100:null,'%','Adaptado',f.fonte,'Tributos÷receita bruta×100');
 if(a){for(const k of ['liquida','impostos'])add(f.periodo,'Variação '+k,variacao(f[k],a[k]),'%','Adaptado',f.fonte,'Comparação com '+a.periodo);add(f.periodo,'Variação alíquota',aliquota(f)!==null&&aliquota(a)!==null?aliquota(f)-aliquota(a):null,'p.p.','Adaptado',f.fonte,'Comparação com '+a.periodo)}
 add(f.periodo,'Alíquota efetiva IR/CS',aliquota(f),'%','Adaptado',f.fonte,'Despesa IR/CS ÷ LAIR ×100');
 add(c.b.data,'Tributos a recuperar',c.b.total,'R$ mi','Real',c.b.fonte,'Tributos a recuperar');for(const x of c.itens)add(c.b.data,x.nome,x.valor,'R$ mi','Real',c.b.fonte,'Tributos a recuperar');
 add(ano==='Todos'?dip.horizonte:ano,'Investimentos previstos',dip.valor,'R$ mi','Adaptado','dip','Soma dos totais selecionados; previsão regulatória, não CAPEX realizado');return r;
}

export function registrosCreditos(d,filtros){
 const c=leituraCreditos(d.creditos,filtros.fim,filtros.inicio,filtros.tributo),r=[];
 for(const x of [c.a,c.b].filter(Boolean)){
  for(const t of c.escolhidos)r.push([x.data,t.nome,x[t.k],'R$ mi','Real',x.fonte,'Tributos a recuperar']);
  for(const k of ['total','circulante','nao_circulante'])r.push([x.data,k,x[k],'R$ mi','Real',x.fonte,'Composição total, não subconjunto selecionado']);
 }
 for(const t of c.itens)r.push([c.b.data,'Participação '+t.nome,t.participacao,'% do total','Adaptado',c.b.fonte,'Tributo÷saldo total×100']);
 if(c.a)for(const t of c.escolhidos){r.push([c.a.data+' a '+c.b.data,'Δ '+t.nome,t.delta,'R$ mi','Adaptado',c.b.fonte,'Final−inicial']);r.push([c.a.data+' a '+c.b.data,'Contribuição '+t.nome,c.delta===0?null:t.delta/c.delta*100,'% do Δ líquido','Adaptado',c.b.fonte,'Δ componente÷Δ total×100; não é causa'])}
 return r;
}
