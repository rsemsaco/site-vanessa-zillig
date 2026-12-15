# Site Profissional - Vanessa Zillig

## Escopo

Redesign experimental da página inicial do repositório `rsemsaco/site-vanessa-zillig`, na branch `experiment/maximum-fidelity`. Base `23b2eb98ac08c4dcf9a08605241d02ced1d9ce97` de `main`. O domínio canônico existente é `vanessazillig.com`.

A proposta aplica a linguagem de caderno, papel, cartões e adesivos da referência SuperrBook a um site de psicologia. A composição, as ilustrações, as interações e o código foram desenvolvidos para a Vanessa. A referência foi consultada na página pública e nos quatro anexos de design. A página pública apresentou uma entrada tipográfica, um caderno que abre durante a rolagem, cenas de conteúdo com seleção, uma galeria de capas e um fechamento de marca. A inspeção visual da referência ocorreu em desktop, por amostragem de estados da rolagem. [SuperrBook](https://www.superr.ai/)

## Matriz de comparação

| Área | Evidência da referência | Implementação | Adaptação |
| --- | --- | --- | --- |
| Cabeçalho | Ícone pequeno no canto e CTA persistente de contorno | Ilustração original em botão de início e CTA de WhatsApp | Marca, destino e rótulo próprios. |
| Hero | Fundo creme, título minúsculo, texto manuscrito e objeto ampliado | Título em duas linhas, sublinhado desenhado, caderno de capa caramelo com o retrato público de Vanessa | A foto virou uma impressão presa à capa. O caderno, o lápis e as marcas são CSS e SVG próprios. |
| Caderno aberto | A rolagem altera a geometria do produto e leva a uma interação | Capa com dobradiça e abertura reversível, seguida de um índice navegável | O índice cumpre a função de orientar a navegação. A demonstração de produto em vídeo pertence à referência. |
| Cenas de conteúdo | Opções do produto alteram o painel ao lado da lista | Três abas verticais de acompanhamento que alternam folhas ilustradas | Três momentos do atendimento substituem os recursos do dispositivo. |
| Galeria | Capas coloridas de tamanho expressivo, anotações e adesivos | Dois cadernos com opções reais de atendimento, deslocando-se em direções opostas | Cores de capa próprias, dois objetos e contato por modalidade. |
| Fechamento | Composições mais leves seguidas de banda laranja | Retrato, dúvidas e CTA final em banda laranja | Conteúdo profissional e navegação próprios. |

O creme `#fdfbf9`, o cacau `#2b1a07`, o laranja `#ff6f1e`, o fundo secundário `#f7efe9` e a largura máxima de 1200 px seguem os anexos. A superfície final usa o laranja válido da paleta. O token isolado `#ff6f1` estava incompleto. Texto manuscrito em laranja escuro preserva legibilidade. As fontes são Bricolage Grotesque para títulos, Fraunces para a leitura, Geist para rótulos e controles, e Kalam para anotações. Bricolage e Fraunces substituem Gelica e a forma ilustrada do título. As licenças OFL acompanham os WOFF2 locais em `assets/fonts/`.

## Movimento e controles

| Interação | Implementação | Intervalo e comportamento |
| --- | --- | --- |
| Entrada | Revelação vertical por linha e traço desenhado. Caderno desloca, gira e assenta. Adesivos entram em sequência. | Linhas com 900 ms e intervalo de 125 ms. Caderno com 1.300 ms. Adesivos com 690 ms e pequenos atrasos. A curva principal é `cubic-bezier(.19, 1, .22, 1)`. |
| Capa em destaque | Perspectiva 3D acompanha o ponteiro e retorna no abandono | Até ±4,5° em X e ±6,5° em Y. Em toque, permanece o movimento por rolagem. |
| Abertura do caderno | Uma folha gira sobre o eixo da lombada | De −18° a −174°, proporcional à posição vertical e reversível. A folha repousa aberta quando há foco interno ou preferência por movimento reduzido. |
| Índice | Diálogo nativo com links e foco gerenciado | Abre em 500 ms. Escape e o botão de fechar retornam ao gatilho. Navegar pelo índice move o foco para a seção de destino. |
| Abas | Folhas empilhadas deixam à vista a nota selecionada | 500 ms por troca. Âncoras funcionam sem JavaScript. Setas, Home, End e Espaço navegam com teclado. |
| Capas de atendimento | Deslocamento oposto por rolagem, com rotação que se alinha em hover ou foco | Excursão proporcional à posição vertical. Amplitude de 104 px em desktop e 42 px em viewport estreita. |
| Dúvidas | Disclosures HTML com estados aberto e fechado | Expansão por teclado ou toque. |

As durações e curvas acima descrevem a implementação. A inspeção pública confirmou a sequência de estados visuais da referência. Tempos exatos, curvas proprietárias, técnicas internas e o comportamento em resolução móvel do original ficaram sem verificação. A adaptação usa CSS, um quadro de atualização por rolagem e observação de cenas visíveis. O modo de movimento reduzido entrega as mesmas seções e controles em estado estático.

## Conteúdo e integrações

- `index.html` reúne os textos, as fotos e os links da página. Mantém o nome, o CRP, a formação, os idiomas e as modalidades já informados pelo projeto. As frases introdutórias, anotações, títulos e resumo das etapas são provisórios e devem passar pela revisão editorial da Vanessa. As ilustrações são candidatas à aprovação visual.
- `assets/vanessa-portrait.webp` é uma cópia otimizada do retrato existente. A versão PNG original permanece disponível para os metadados sociais. A localização do consultório continua disponível por consulta direta. A explicação por demanda, a descrição detalhada da formação e experiência e a apresentação extensa da abordagem ficaram para a revisão editorial. O histórico Git guarda a redação anterior.
- As âncoras `#psicoterapia`, `#abordagem`, `#modalidades`, `#processo`, `#sobre` e `#duvidas` continuam resolvendo. O caminho `privacy.html`, o LinkedIn, as referências científicas e três mensagens originais de WhatsApp seguem disponíveis. Os botões finais e principais abrem conversas sem envio automático.
- `script.js` mantém a preferência `vz_analytics_consent` e o evento `generate_lead`. O carregamento do GA4 exige HTTPS oficial e consentimento. As preferências podem ser redefinidas pela página de privacidade. A prévia em servidor local mantém métricas desativadas.
- `notebook.css` controla a apresentação. `notebook.js` controla a abertura, o índice, as abas e o movimento. O build estático copia os arquivos e ativos para `dist/`. Os workflows de CI e Pages, metadados canônicos, favicon, robots e sitemap fazem parte da configuração existente.

## Validação

| Critério | Resultado | Evidência |
| --- | --- | --- |
| Composição e tipografia | Revisadas em 1440 × 900 e 390 × 844 | Capturas da primeira dobra e da página completa no ZIP. Os cinco arquivos WOFF2 carregaram. O Chromium confirmou o uso de Bricolage Grotesque nos glifos do título. |
| CSS e movimento | Abertura reversível por rolagem e redução de movimento verificadas | Matrizes de transformação medidas em posições diferentes. Inclinação por ponteiro, retorno, rolagem, índice e troca de notas aparecem na gravação de 17 segundos. |
| Responsividade | Sete larguras passaram sem rolagem horizontal | 360, 390, 430, 768, 1024, 1440 e 1920 px em Chromium 147 com viewports emuladas. Também foi verificado o redimensionamento para paisagem. Firefox, Safari e dispositivos físicos ficaram fora da validação. |
| Interação e acessibilidade | Teclado, foco, toque e leitura sem JavaScript verificados | Teste de saltar para o conteúdo, Escape e retorno do foco, navegação nas abas, FAQ e links internos. No axe-core, 24 regras WCAG 2.x A/AA passaram, com zero violações detectadas nos estados iniciais de 390 e 1440 px. |
| Desempenho | Aproximadamente 191 kB de recursos codificados na primeira carga desktop local | Resource Timing, sem o HTML principal. Retrato WebP com cerca de 59 kB, carregamento diferido abaixo da dobra e sem bibliotecas em execução. Core Web Vitals e Lighthouse ficaram sem medição. |
| Contato, privacidade e build | Checagens estáticas e build passaram | Navegação para privacidade, consentimento, redefinição e evento de WhatsApp com destinos interceptados. Zero chamadas externas na prévia local. Sem disparos reais durante os testes. |

## Prévia no Windows CMD

A partir do ZIP, extraia os arquivos e execute `Iniciar-Previa.cmd`. O launcher usa Node.js e disponibiliza o build em `http://127.0.0.1:8011/`.

A partir de um clone existente, execute estes comandos com Node.js 20+ e Python 3:

```cmd
git fetch origin
git switch experiment/maximum-fidelity
git pull --ff-only
npm run check
npm run build
py -m http.server 8011 --bind 127.0.0.1 --directory dist
```

## Aprovação e fases posteriores

A revisão editorial pode começar após a aprovação visual da composição, da tipografia e da coreografia. Confirmar a redação profissional e os ativos definitivos antes do merge. Após eventual publicação, validar domínio, HTTPS, rastreamento e conversão. No Search Console, validar propriedade, enviar o sitemap e solicitar indexação. No GA4, conferir `page_view` e `generate_lead`. Medir de 7 a 14 dias, iniciar divulgação orgânica e, se pertinente, planejar Google Ads por 30 dias com verba definida, grupos por intenção, conversão de contato e revisão semanal.
