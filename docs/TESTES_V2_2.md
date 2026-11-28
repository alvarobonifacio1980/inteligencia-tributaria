# Evidências de aceite — V2.2.0

28/11/2026. Evolução de interface e navegação, sem novas fontes ou regras tributárias. Linha de base: `2703ac8400032147b679989ced855d67aac83c9c` (V2.1.2 e ajustes posteriores). Branch recuperável `baseline-v2-1-2-20261128`; trabalho em `v2-2-experiencia-decisao`. Sem force push. Publicação via PR/merge normal.

## Conteúdo preservado e percursos

| Conteúdo anterior | Local atual |
|---|---|
| Receita líquida, tributos sobre serviços, razão, variações e dois gráficos | Diagnóstico → Resultado, patrimônio e caixa; também Histórico e operações. Consolidado separado da controladora. |
| Composição dos créditos e participações | Diagnóstico → Créditos; botão/segmento seleciona tributo. |
| Cinco KPIs e três mensagens executivas | Três frentes integradas na visão estratégica; indicadores financeiros nos locais acima. |
| DVA, DFC, compensações, contingências, histórico e operação | Mesmas subabas do diagnóstico. |
| DIR/DIP e CAPEX gerencial | Eficiência → Investimentos DIR/DIP, com filtro de exercício e tabela por classe. |
| DIRBI, REIDI e REPORTO | Eficiência → DIRBI e regimes, com programa e tributo. |
| Motores, simuladores e três business cases | Cenários e projetos, sem mudança de fórmulas/premissas iniciais. |
| Fontes, legislação e referências complementares | Mesmos módulos/subabas e links autênticos. |
| Exportação e impressão | Menu Ações; exportações dos simuladores continuam no próprio cenário. |

Percursos verificados:

1. Capital de giro → Analisar créditos → Analisar ICMS → quadro RJ/SP e ausência de detalhamento MG → Comparar alternativas → BC01. Estoque não alimenta automaticamente principal elegível.
2. Eficiência fiscal → Investigar variação → reconciliação no mesmo período financeiro → ajustes/fórmula → DVA ou caixa/compensações → ação e critério qualitativos. Em2024, aviso explícito de indisponibilidade e escolha, sem substituir por2025.
3. Reforma/CAPEX → Investimentos → exercício 2028 → Via Permanente → Simular prazo → CAPEX híbrido com base 1975,822012mi → retorno preservando filtro → Examinar BC03. Hipótese e resultado calculado mantidos na ficha.
4. Reforma → Impactos e funções → contratos e preços → BC02. Critérios e responsabilidades são propostas, não diagnóstico interno.
5. DIRBI → REIDI → COFINS: total 34,830mi; retorno à sessão mantém seleção. Contingências e fontes continuam acessíveis diretamente.

O rótulo Visão estratégica mantém `#executiva`. Demais hashes são preservados. Voltar/Avançar usa histórico nativo; o retorno de interface informa origem anterior. Links diretos utilizam referências iniciais identificadas; não serializam premissas na URL. Recarga restaura os valores iniciais; navegação dentro da sessão conserva estado. Selecionar explicitamente uma classe DIP substitui somente a base do CAPEX e seu vínculo, sem redefinir demais parâmetros.

## Matriz de aceite

| ID | Resultado | Evidência efetiva |
|---|---|---|
| A01 | Aprovado | Capturas antes/depois em 1366×768, escala100%. Três cards completos terminam em715px; acessos complementares na primeira dobra. Último período9M2026. Celular390px com empilhamento. |
| A02 | Aprovado | Períodos2024/2025 e9M2026 inspecionados; 2024 sem comparação/reconciliação indevida. Estoque 30/09/2026 e DIP 2027–2029 independentes do filtro financeiro. Comparação por grupo e anterior testada. |
| A03 | Aprovado | Testes de999/1000mi, negativos, zero/−0, nulos, não finitos, mil/reais e valores pequenos; sinais de% e p.p. Apenas apresentação arredondada. |
| A04 | Aprovado | Três botões, destinos corretos, retorno e período9M2026 na reconciliação.2024 gera aviso próprio. |
| A05 | Aprovado | Percursos acima executados por controles de interface, com BC01/BC02/BC03 específicos. |
| A06 | Aprovado | Composição→tributo; subconjunto circulante RJ/SP explicitamente distinto do ICMS total; MG indisponível. DIP→ano→classe e DIRBI→programa→tributo. Agregados conferidos em testes. Interação ECharts e alternativa por controles/tabela compartilham os mesmos filtros; testes manuais usaram as alternativas acessíveis. |
| A07 | Aprovado | Hash direto, recarga, rota inválida com fallback estratégico, Voltar/Avançar, título e foco do módulo. Retorno seguro à estratégia em acesso direto. |
| A08 | Aprovado | Principal manual 73mi preservado ao visitar BC01 e retornar; ficha mostra ganho 6,483mi. DIP 2028/Via Permanente manteve vínculo e classe no CAPEX, ganho 3,507mi, BC03 correspondente e filtro de origem preservado. |
| A09 | Aprovado | Arquivos de cálculo, simuladores, regras e bases idênticos à linha de base; SHA256 em INTEGRIDADE_V2_2.json. Fixtures independentes de todos os motores continuam aprovadas. |
| A10 | Aprovado | Inventário acima e inspeção das análises realocadas, gráficos, séries, controladora e fontes. Nenhuma fonte coletada ou suprimida neste ciclo. |
| A11 | Aprovado com limites | Viewports1366×768,1920×1080,768×1024,390×844 e320×844; sem overflow global nas rotas inspecionadas, tabelas com rolagem própria. Menu, teclado/Enter, Escape e retorno de foco no modal. Zoom nativo200% inspecionado em cenário/ficha, com menu recolhido e reflow. Sem aparelho físico, estudo de usabilidade ou certificação integral WCAG; orientação não testada em equipamento real. |
| A12 | Aprovado com limites | CSV executivo baixado em página direta e conferido:16 registros, unidade original, precisão, natureza, fonte e métricas realocadas. Exemplar em evidencias-v2-2/exportacao-executiva.csv. Impressão inspecionada via estilos de mídia: sem menu, números/fontes e natureza visíveis. Sem impressão em dispositivo físico; paginação de cada impressora não certificada. |
| A13 | Aprovado | Testes de integração existentes: falha do serviço, retirada, recusas legadas, DNT/GPC, payload e deduplicação. Novo aprofundamento limitado por rota em teste. QA usa exclusão explícita; não foi enviada visita real só para validar UI. |
| A14 | Aprovado | 39 testes JS + 16 Python = 55, todos aprovados; build e CI aprovados. PR #5, merge 05deab7 e deploy 46172275594 concluídos com sucesso. |
| A15 | Aprovado com limites | Baseline JS863,41kB/gzip285,71kB; evolução final registrada no log de build. Aumento próximo de1,3%gzip, sem dependência nova. Prontidão observada no harness: baseline 598ms, nova 185ms, uma amostra por versão; primeira medição direta anterior 342ms. Medições locais pontuais, cache/rede sem controle laboratorial; não constituem garantia ou benchmark de usuários. |

## Gate visual e integridade

Capturas de navegador com o mesmo harness/viewport1366×768, 100%; o recorte exclui os controles de QA. A versão anterior exibia cinco KPIs, mensagens repetitivas e gráficos na mesma capa; a nova mostra três números, três leituras e três ações. Os cards completos cabem na primeira dobra sem reduzir fonte para forçar o encaixe. Redução de redundância e densidade comprovada nas capturas. Leitura em um minuto é objetivo de design, sem teste com gestores reais.

- [Antes,1366×768](evidencias-v2-2/antes-1366.jpg)
- [Depois,1366×768](evidencias-v2-2/depois-1366.jpg)
- [Celular,390×844](evidencias-v2-2/depois-390.jpg)

Fontes/transformações abrem por clique, toque ou teclado; dados reais, adaptados e previsão oficial continuam identificáveis por texto. Azul-marinho/azul/amarelo preservados, SVGs locais originais sem CDN/licença de terceiros. Referências públicas permanecem autênticas, identificação editorial genérica. Sem menções a planejamento privado. Não houve coleta online de novas fontes.

## Rollback

Preferir reverter o merge da V2.2 por novo commit (`git revert -m 1 <SHA-do-merge>`), em branch de correção, PR e merge normal. Em seguida aguardar o workflow Validar e publicar e conferir a URL/versão/assets. Alternativa recuperável: comparar com `baseline-v2-1-2-20261128` e restaurar apenas os arquivos desta release por novo commit, preservando alterações posteriores. Nunca mover main à força. Bases e normas não foram modificadas.

## Custos e limites

R$ 0,00 de infraestrutura/ferramentas adicionais. Nenhuma conta, servidor, pacote pago, cartão, trial ou serviço novo. GitHub Pages e Umami já existentes preservados; não se faz promessa sobre consumo do ambiente de trabalho.

Permanecem limitações de fontes e escopos documentadas anteriormente, hipóteses sem validação interna e ausência de dados detalhados completos por UF. As verificações não equivalem a parecer tributário, auditoria, teste com gestores ou homologação em aparelhos físicos. Encerrar o escopo da V2.2 após publicação, sem abrir funcionalidades adicionais.

## Publicação confirmada

Release `2.2.0`, merge `05deab6975f6facee1decd1131d6deaa74916f98`, PR #5. Validação pré-merge `46172204346`, publicação `46172275594`, ambas aprovadas. HTTP 200 e asset `index-XuB2qDZE.js` confirmados; JSON público idêntico à base local/linha de base. Detalhes em [HTTP_PUBLICO_V2_2.json](HTTP_PUBLICO_V2_2.json).

Navegador sem autenticação: versão 2.2.0, três cards, fontes/modal, retorno, período2025 na reconciliação, ICMS, principal manual 73mi e BC01; DIP 2028/Via Permanente1975,822012mi no CAPEX híbrido; hash direto de riscos. Viewport 390×844 da produção inspecionado:375px úteis/375 px scrollWidth, menu e Sobre funcionais. Testes excluídos antes da primeira requisição; SDK Umami ausente nessas sessões. Sem tokens ou painel administrativo publicados.

O build da linha de base para comparação fica localmente ignorado em `tests/baseline/`; para reproduzir, compilar o commit da branch baseline com base relativa e servir seu dist nesse diretório. O harness de viewports não integra o bundle de produção.

Rollback concreto: `git revert -m 1 05deab6975f6facee1decd1131d6deaa74916f98`, seguido de PR, CI e conferência da versão anterior; preservar alterações posteriores. Nenhum rollback foi necessário. Escopo V2.2 encerrado, sem nova funcionalidade iniciada.
