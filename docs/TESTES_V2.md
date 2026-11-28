# Validação V2.1 — 27/11/2026

Ambiente: Node 24, Python 3.12 (runtime analítico com Pandas/openpyxl), Chrome cloud. Mantidos os testes da V1.

## Automatizados

- 23 testes JS aprovados: VP original, transição legada preservada na biblioteca, excedentes, CAPEX condicional, fluxo ICMS, novos CAPEX/contratos e fixtures, CBS 0/100, vazio/inteiro, natureza, LAIR não aplicável, ponte com cruzamento de zero, alteração de fixture e CSV seguro.
- 16 testes Python aprovados: originais e novas somas DIR/DIP, traços/zero, DVA e sinal negativo, DFC com valor original, riscos sem duplicação, reconciliações 9M e fórmulas independentes.
- Build Vite aprovado; pacote cerca de 845 kB / 279 kB gzip, sem fonte externa ou mídia obrigatória. Medição de prontidão separada de tamanho do pacote.
- scripts/evoluir_v2.py executado sobre arquivos oficiais válidos, confrontando CVM e PDFs; data/conciliacao_v2.json contém hashes, valores e inspeção das planilhas.
- Script não é um parser universal: valores de controle e mapeamentos exigem revisão diante de novo documento/versão. Divergência de conteúdo interrompe; falha de conectividade pode preservar snapshot com aviso e motivo, se opção explícita.

## Fontes e inspeção

DIR/DIP: página única renderizada e conferida visualmente; inteiros e notas originais preservados. Apresentação 3T26 p.6 renderizada, p.17 extraída/conferida; cores de comparação e rótulos influenciaram ajustes incrementais, sem copiar marca ou slides.

DFC consolidada ITR p.30 (não p.28, que é controladora); DVA ITR p.33 (não p.32, controladora). DVA anual DFP p.46. Valores conciliados à CVM com CNPJ, maior versão, moeda REAL, escala MIL e período acumulado correto. Planilhas sem execução de macros; nenhum vínculo externo encontrado. E16 = arredondar(fixa + variável × distância, 2) reproduz o cache, sem ICMS. Campo de vigência conservado sem inventar início/fim de validade.

## Funcional e visual executado

- V1 pública mantida enquanto a V2 era inspecionada localmente; baseline a961724.
- Visão executiva inicia 9M2026; filtro 2025 e nove meses preserva séries equivalentes; alíquota recente 33,10% e diferença 5,62 p.p.
- Reconciliação anual preservada; seleção 9M2026 apresentou 428,676 mi; detalhamento separado dos ajustes anuais.
- Créditos: campo vazio gerou aviso e conservou o último resultado válido, sem zero implícito.
- Reforma: receita pública tornou Híbrido; editar referência para 100 restaurou Sintético; CBS zero apresentou cenários 0/0/2 sem travamento.
- CAPEX: seleção Material Rodante/2028 vinculou 256,512139 mi e impediu edição; modal abriu com valor, transformação, fórmula e fonte; Escape fechou.
- Navegação por hash, Voltar/Avançar e título testados; estado dos cenários preservado na navegação da sessão.
- 390×844 por iframe: seis subabas de diagnóstico, duas de eficiência, matriz, reforma plena, CAPEX, contratos, business cases e fontes verificadas com largura útil 375 px e scrollWidth=clientWidth=375. Capturas executivas e de controles móveis inspecionadas. Não equivale a aparelho físico.
- Logs consultados até aqui: erros observados eram de extensão Chrome, não da origem da aplicação.

## Gates finais

Desktop 1366/1920, estilo de impressão, CSV efetivamente baixado, desempenho, CI da branch e acesso público após deploy: registros acrescentados conforme verificação; não presumir aprovação por implementação.

Sem teste em Safari/Firefox ou dispositivo físico; não se alega auditoria integral de operações reais.

## Verificações complementares

- Desktop equivalente 1366×768 por iframe: captura inspecionada, cards e fontes legíveis; largura útil 1351 px sem overflow. 1920×1080: layout renderizado com largura útil/scroll 1905/1905; a captura de tela ampla falhou por timeout do serviço mesmo na tentativa com recorte. Não se alega inspeção visual integral dessa captura; limitação não afeta o layout 1366 ou móvel conferidos.
- Medição no Chrome local: atributo data-ready-ms = 269 ms após navegação no iframe, usando performance.now() até dois frames após leitura da base. É condição local sem estrangulamento e não garantia de 3 s em rede pública. Medição após deploy registrada separadamente.
- CSV de CAPEX efetivamente baixado pelo navegador. Fórmulas, unidade e proteção de texto testadas em JS; download preserva premissas e resultados do cenário ativo.
- Estilo de impressão aplicado pelo harness de QA: inputs continuaram visíveis (display grid), valores 1086.252267 / 50 / 10 / 80 / 12 / 6 / 10 / 0 preservados; resultado, unidade e fonte visíveis em captura. Não se alega PDF paginado em impressora física. Natureza recebe rótulo próprio para impressão.
- Contratos: entrada referência 12/pleno8 exibiu Δ−4 e residual−2 no compartilhamento de 50%; 100% zerou o residual. BC03 aberto exibiu o mesmo ganho 1,928 mi do cenário CAPEX da sessão, com hipóteses e fonte.
- Teclado de subabas, hash e retorno testados. Console da origem da aplicação sem erros nos logs consultados; mensagens de extensão separadas.

- CI isolada run 46045850771: validação aprovada, publicação ignorada por branch; V1 permaneceu no ar. Coleta run 46045918452 falhou antes dos scripts por HTTP 403 do repositório Microsoft na imagem ubuntu-latest 26.04. Corrigido para imagem estável ubuntu-24.04 e instalação de Poppler somente se ausente; sem desativar assinaturas ou certificados.

## Gate consolidado antes da publicação

- CI final da branch fdbc400: [run 46046447545](https://github.com/alvarobonifacio1980/inteligencia-tributaria/actions/runs/46046447545), validação aprovada e deploy ignorado conforme proteção da branch.
- Coleta online ampliada: [run 46046414220](https://github.com/alvarobonifacio1980/inteligencia-tributaria/actions/runs/46046414220), concluída com sucesso. PDFs, CVM, DIRBI e fontes V2 foram processados; não houve aviso de reutilização nesta execução. A imagem ubuntu-24.04 resolveu a preparação do ambiente. Artefato 15222517309, evidencias-coleta, retenção sete dias.
- Acrescentado teste de rejeição de snapshot DIP alterado em uma unidade: validar() rejeita antes de substituir publicação. Total final local: 23 JS + 16 Python = 39 testes, build aprovado. Ajustes editoriais finais preservam fontes nos contratos derivados e estimativas históricas REIDI já conferidas na V1, agora na base em vez de duplicadas no JSX.
- Nenhum erro material conhecido nos dados e cálculos apresentados. Gate de publicação autorizado pelo escopo; V1 recuperável e URL preservada. Verificação pós-deploy será registrada em seguida.

- Viewport adicional 320×844: página com largura útil305 e scroll305. A inspeção identificou legenda longa no DIP; ajustados espaço inferior, exclusão do total auxiliar da legenda, rótulos por largura e tooltip confinado. Tabelas e descrições mantêm valores acessíveis.

- Inspeção final do DIP a390 px: totais acima das colunas, legenda sem o total auxiliar e tooltip contido. Página manteve375/375. Histórico REIDI da V1 permanece com valores na base e fonte; não duplicado no JSX.

## Publicação verificada

Release `a23e86bf5f3c17d55a907732343b790078ae7d4d`, merge PR1. Run `46047253655`: validação e GitHub Pages concluídos com sucesso. Versão pública 2.1.0 na mesma URL.

Navegador público confirmou executivo recente, DIP Material Rodante2028 → cenário com256,512139 mi, modal Híbrido, desvinculação/edição/reset, DFC19,087 mi e recarga do hash de caixa. Console consultado sem erros da origem. Prontidão medida nessa navegação pública:480 ms até dois frames após a base; execução Chrome cloud, sem restrição artificial, amostra única. Não garante desempenho em outra rede/aparelho.

HTTP sem cookies/Authorization em HTTP_PUBLICO_V2.json; HTML, JS, CSS e JSON com200. Assets públicos comparados byte a byte ao build local aprovado, confirmando versão do código servido. Nenhum dado interno ou contato externo.


## Verificação V2.1.1 — 27/11/2026

- Coleta offline e 39 testes existentes (23 JavaScript, 16 Python): aprovados; build Vite aprovado. Fórmulas dos simuladores preservadas.
- Visão executiva: cinco cards, quatro botões de período e três gráficos; mensagens posicionadas antes dos gráficos. Seleção 2025 atualizou alíquota para 27,76% e variação −3,11 p.p.; 9M2026 preserva 33,10% e +5,62 p.p. Estoque e DIP mantêm datas próprias.
- Card DIP: R$7.709,5 mi derivados da soma anual; modal mostrou origem, conversão, fórmula e limites. Links internos para diagnóstico/cenários e links de fontes conferidos no DOM.
- CSV executivo baixado pelo navegador após seleção 9M2026. Formatação/segurança CSV coberta pelos testes existentes; exportação ampliada com alíquota, estoque e DIP.
- Desktop1366 inspecionado; viewport1920: cinco colunas, sem overflow nos cards. Móvel390: cinco cards e três gráficos, largura útil375 e conteúdo375, sem rolagem horizontal. Impressão: estilo aplicado, navegação oculta, mensagens em coluna e conteúdo preservado; não equivale a teste físico de impressora.
- Regressão funcional: prazo proposto de6 meses refletido no BC01 (principal50, prazo24→6, custo0,5 e taxa12%): benefício incremental em VP R$6,886 mi.
- Sobre: textos de independência presentes; avisos anteriores preservados. README e rótulos estratégicos revisados. Nenhum módulo ou simulador novo.
- Limites: validação em navegador Chromium remoto e viewport emulado; Safari/Firefox, dispositivo físico e impressão física não comprovados.

## Evolução V2.2.0

Registro acima preservado como histórico. A interface e navegação atuais, a matriz A01–A15, as capturas e o rollback estão em [TESTES_V2_2.md](TESTES_V2_2.md). Publicação confirmada em [HTTP_PUBLICO_V2_2.json](HTTP_PUBLICO_V2_2.json). Dados, regras e fórmulas anteriores foram preservados.
