# Evidências e aceite — V2.2.1

28/11/2026. Refinamento incremental de apresentação e contexto temporal. Linha de base: `bb91e020634e70c174fece1aab5854f3aec1d9f3`, V2.2.0 publicada. Branch recuperável `baseline-v2-2-0-20261128`; trabalho isolado em `v2-2-1-refinamento`. Produção preservada durante desenvolvimento. Sem novos serviços, dependências, fontes ou motores.

## Comportamento entregue

- Capital de giro seleciona uma posição patrimonial, compara apenas com a posição imediatamente anterior disponível e identifica a contribuição aritmética de maior relevância na direção do movimento. Primeira posição sem comparação fictícia. Colunas de base zero; posições posteriores são contexto da série completa, com fontes disponíveis no modal.
- Eficiência fiscal seleciona período consolidado, compara somente grupos equivalentes e mostra diferença em p.p. Minigráfico anual separado do acumulado de nove meses, com referência nominal de 34%, sem meta ou semáforo de desempenho. Leitura deriva de LAIR, despesa e reconciliação disponível.
- Reforma/CAPEX seleciona o horizonte completo ou ano do DIP; mostra previsão, participação ou classe de maior materialidade, sem comparar plano plurianual com realizado anual. O ano chega à análise e a classe pode alimentar explicitamente o CAPEX, preservando outros parâmetros.
- Composição e ponte compartilham saldo final; legenda quantitativa selecionável, denominador de participação sempre no total; circulante/não circulante integrados, sem KPIs repetidos. Seleção evidente, limpeza simples, precisão adaptativa para valores pequenos e quadro UF limitado ao intervalo documentado.
- Dropdown Ações removido. Impressão discreta na capa; CSV contextual nas análises; os 16 registros antes exportáveis na capa seguem em Resultado, patrimônio e caixa → Exportar síntese completa, para a seleção padrão. Sem comparação disponível, as linhas comparativas são omitidas, como antes. Contextos de resultado, patrimônio e DIP são identificados.
- Ao abrir a subaba Business cases de um simulador, a ficha correspondente é aberta: créditos→BC01, reforma/contratos→BC02, CAPEX→BC03. Rotas e todas as premissas permanecem nos componentes existentes.
- Atalhos complementares mantidos sem números adicionais: melhor legibilidade sem ampliar densidade. Menu agrupado, hash, referências e independência preservados.

## Valores conferidos

Todos derivados da base; as referências abaixo são evidências, não constantes da interface. Testes automatizados estão em `tests/leitura.test.mjs`, além dos testes anteriores.

| Contexto | Evidência |
|---|---|
| Créditos31/12/2024,31/12/2025,30/09/2026 | 466,660;387,951;553,764 R$mi |
| Redução dez/25 frente a dez/24 | −78,709 R$mi; principal contribuição negativa de PIS/Cofins |
| Aumento set/26 frente a dez/25 | +165,813 R$mi; +42,74%; IR retido+77,599 R$mi e46,80% do Δ |
| Composição set/26 | ICMS277,596; PIS/Cofins129,005; IR retido146,391; Outros0,772 R$mi |
| Maturidade contábil set/26 | Circulante379,308; não circulante174,456 R$mi; participação31,50% |
| Parcela pequena na ponte | Outros−0,007 R$mi; contribuição−0,004% exibida, sem falso−0,00% |
| Alíquotas2024/2025/9M2025/9M2026 | 30,87%;27,76%;27,48%;33,10%; diferença recente+5,62p.p. |
| DIP2027/2028/2029 | 2.299.407.714;2.849.161.485;2.560.955.015 reais; total7.709.524.214 reais |
| DIP 2028 no CAPEX | Via Permanente1975,822012 R$mi; prazo alternativo manual 9 meses preservado; BC03 mostra ganho1,733 R$mi nas demais premissas padrão |
| Cenário de crédito manual | Principal73 R$mi,24→12 meses, custo0,5 e taxa12%: ganho6,483 R$mi na ficha BC01 |

## Percursos executados

1. Capa: alterar separadamente data patrimonial, período financeiro e ano/horizonte; apenas o respectivo card muda. Testados 2024/2025/9M2025/9M2026, três posições e DIP 2028/horizonte. Datas mais recentes e horizonte completo como padrão.
2. Capital de giro→créditos, primeira posição sem ponte ou UF de outra data. Selecionar ICMS/Outros, limpar, alterar saldo final e comparar com posição anterior. Participação do tributo continua no total; ponte usa subconjunto. UF de31/12/2025→30/09/2026 é RJ/SP; MG indisponível, sem atribuir a diferença.
3. Créditos→simular prazos→principal manual 73→Voltar/Avançar do navegador: data/tributo preservados e principal continua 73. BC01 usa o resultado dinâmico.
4. Eficiência 2024→reconciliação: aviso de indisponibilidade, sem substituir por 2025.9M2025→reconciliação→DVA preserva 9M2025. Detalhes anuais deixam de exibir indevidamente texto de período parcial.
5. DIP 2028→classe Via Permanente→CAPEX→prazo alternativo 9→retorno→BC03: vínculo, ano e parâmetro preservados. Contratos→Business cases abre BC02.
6. Hash direto e inválido, recarga com valores iniciais, menu móvel, fonte/modal por teclado, Escape e retorno de foco. Fichas e análises restantes preservadas.

Selecionar explicitamente o card recebe aviso de que o intervalo foi ajustado ao saldo anterior disponível; tributo da sessão é preservado. Alterações manuais válidas da posição inicial são mantidas ao mudar saldo final; início inválido é ajustado com aviso. A escolha manual Sem comparação permanece ao mudar a posição final. Navegação comum e histórico não apagam escolhas; recarga restaura referências iniciais, conforme comportamento documentado anterior.

## Matriz R01–R15

| ID | Resultado na versão em validação | Evidência |
|---|---|---|
| R01 | Aprovado | Defaults recentes e DIP completo; três cards completos em 1366×768/100%, terminando aproximadamente em730px. Texto de insight 16px. |
| R02 | Aprovado | Seletores independentes exercitados no navegador; dados, série, contexto e leitura acompanham a seleção. |
| R03 | Aprovado | Primeira data e período sem anterior tratados; LAIR≤0, despesa/período ausentes e valor nulo testados sem alíquota ou comparação inventada. |
| R04 | Aprovado | Aumento, queda, zero, sinais mistos, contribuinte>100%, negativos e precisão adaptativa em testes; tabela real Outros−0,004% conferida. |
| R05 | Aprovado | Colunas com base zero, unidades, destaque por seleção e resumo textual; financeiro por grupos equivalentes; DIP explicitamente previsto. Todos os dados acessíveis por controles/tabelas ou modal. |
| R06 | Aprovado | Saldo selecionado chega aos créditos; composição e ponte sincronizadas; primeira posição sem ponte; filtro visível e limpeza. |
| R07 | Aprovado | RJ/SP somente para intervalo documentado; outros intervalos mostram indisponibilidade. Não foi inventado saldo MG. |
| R08 | Aprovado | Período preservado na reconciliação e DVA;2024 sem fallback silencioso. |
| R09 | Aprovado | DIP ano/classe no CAPEX vinculado, parâmetro manual e resultado em BC03 preservados. |
| R10 | Aprovado | BC01/BC02, contratos, caixa, menu, hash direto/inválido e histórico conferidos; dados/regras de riscos, DIRBI e demais módulos preservados. |
| R11 | Aprovado com limites | Downloads efetivos de CSV contextual e síntese completa;16 registros padrão+header, valores, fontes, unidades e precisão conferidos. Estilos de impressão exercitados, seleções temporais e nomes da legenda presentes. Sem impressora física ou certificação de paginação em todos os drivers. |
| R12 | Aprovado com limites |1366×768,1920×1080,768×1024,390×844 e320×844, sem overflow global persistente após reflow. Zoom nativo 200%, teclado/modal, foco, contraste e controles inspecionados. Viewport não equivale a aparelho físico; orientação física, estudo com gestores e certificação WCAG integral não executados. |
| R13 | Aprovado | Bases, motores, regras, simuladores, dependências, analytics e privacidade idênticos à baseline; hashes em INTEGRIDADE_V2_2_1.json. Testes de audiência preservados, QA excluído por query desde a abertura. |
| R14 | Aprovado |54 testes JS +16 Python =70 aprovados; build, diff-check e CI 46202258718 aprovados. Deploy 46202317829 aprovado. Bundle/desempenho abaixo. |
| R15 | Aprovado | URL pública sem autenticação, release/assets e base idêntica conferidos; três percursos, simulador, primeira data, período indisponível, hash direto e viewport móvel verificados. Evidências em HTTP_PUBLICO_V2_2_1.json. |

## Comparação visual e desempenho

Capturas de navegador, zoom 100%, harness com viewport 1366×768; alguns recortes têm 1363px por limite da janela disponível, sem mudança da viewport interna. Capturas móveis 390×844. Diagnóstico completo em janela de 1363px nas duas versões. Comparações não são estudos de usabilidade com gestores.

- [Capa antes](evidencias-v2-2-1/antes-capa-1366.jpg) e [depois](evidencias-v2-2-1/depois-capa-1366.jpg).
- [Capa móvel antes](evidencias-v2-2-1/antes-capa-390.jpg) e [depois](evidencias-v2-2-1/depois-capa-390.jpg).
- [Diagnóstico completo antes](evidencias-v2-2-1/antes-creditos-completo.jpg) e [depois](evidencias-v2-2-1/depois-creditos-completo.jpg).
- [Impressão com seleções históricas](evidencias-v2-2-1/impressao.jpg).

Antes: faixa de período com efeito parcial, números sem contexto gráfico e composição isolada de totais/filtros. Depois: dimensões temporais próprias, minigráficos e leituras por seleção; gráfico, legenda quantitativa e maturidade contábil integrados; ponte com contribuição e ação próximas. Sem fonte artificialmente reduzida para cumprir a dobra.

Baseline: JS876,00kB/gzip289,52kB, CSS30,07kB/gzip6,69kB. V2.2.1: valores exatos no [log de build](evidencias-v2-2-1/build.txt); conjunto comprimido cresce aproximadamente 2,2%, sem dependência nova.

Prontidão medida no mesmo navegador/harness com builds estáticos e rotas excluídas de audiência, alternando três cargas por versão: baseline 283/1156/1128ms; V2.2.1 2047/1158/126ms. Medianas 1128 e1158ms; grande dispersão e amostra pequena, sem inferência estatística ou garantia de rede real. A medição precede ajustes finais de acabamento/seleção da ficha; o perfil de compilação e os motores são os mesmos. Dados brutos em [desempenho.json](evidencias-v2-2-1/desempenho.json). Não se declara benchmark de usuários reais.

## Integridade, implantação e rollback

`src/calculos.mjs`, `src/Cenarios.jsx`, `src/regras.mjs`, base canônica/publicada, dependências, `src/audiencia.mjs` e `src/Privacidade.jsx` foram comparados byte a byte com a baseline. Identidade genérica e fontes originais preservadas. Data da base/normas não foi atualizada por causa do layout; release 2.2.1 possui identificação própria.

Rollback: reverter o merge desta release por novo commit (`git revert -m 1 <SHA-do-merge-V2.2.1>`), em branch/PR, aguardar CI/Pages e conferir assets/versão/URL. Baseline recuperável em `baseline-v2-2-0-20261128`. Não fazer force push nem sobrescrever alterações posteriores. Nenhum rollback necessário na versão em validação.

R$ 0,00 de infraestrutura/ferramentas adicionais; nenhum serviço, conta, cartão, trial ou pacote pago. Fontes adicionais e limitações anteriores não foram reabertas. Não há dados internos, elegibilidade efetiva validada ou promessa de economia. Não iniciar outro escopo após encerrar esta release.

## Publicação confirmada e encerramento

V2.2.1 publicada pelo PR #7, merge `1b6eacdd351870dd320e63616c01619578f81347`. CI pré-merge `46202258718` e publicação `46202317829` aprovados. HTTP 200, asset `index-BdCY11wb.js`, release 2.2.1 e base pública idêntica à baseline confirmados. Relatório: [HTTP_PUBLICO_V2_2_1.json](HTTP_PUBLICO_V2_2_1.json).

Navegador público: seleções independentes, datas na composição, primeira data sem ponte, contribuição de Outros−0,004%, principal manual 73mi e BC01, reconciliação 2025 e ausência 2024, DIP 2028/Via Permanente, CAPEX com prazo manual 9 meses e BC03. Hash direto de riscos e versão móvel 390px sem overflow; menu/Sobre funcionais. Query de exclusão antes do hash e SDK ausente na sessão de QA. Sem regressão material observada.

Rollback concreto por novo commit: `git revert -m 1 1b6eacdd351870dd320e63616c01619578f81347`, seguido de PR, CI e conferência da URL/versão/assets. Baseline `bb91e02`, branch `baseline-v2-2-0-20261128`. Nunca reescrever histórico ou sobrescrever mudanças posteriores.

R01–R15 atendidos com os limites de validação declarados. Infraestrutura e ferramentas adicionais: R$ 0,00. Escopo encerrado, sem funcionalidade adicional iniciada.
