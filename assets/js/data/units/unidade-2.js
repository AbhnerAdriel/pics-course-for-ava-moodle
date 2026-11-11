import {plantSafetyCarousel} from './plantas-uso-seguro.js';

// Conteúdo textual importado do rascunho estrutura_unidade_02.zip.
// Alterações de apresentação somente; ver docs/unidade-2-integracao.md.
const HISTORY = [
  { id:'h1', label:'Pré-História', detail:'O uso de plantas medicinais acompanha a humanidade desde a Pré-História. Registros arqueológicos mostram que civilizações antigas, como egípcios, chineses, indianos e povos mesopotâmicos, já utilizavam ervas para tratar doenças e aliviar sintomas.' },
  { id:'h2', label:'Grécia Antiga', detail:'Hipócrates e, posteriormente, Dioscórides sistematizaram o conhecimento medicinal das plantas, influenciando a prática médica por séculos.' },
  { id:'h3', label:'Idade Média / Renascimento', detail:'O conhecimento botânico continuou sendo preservado e ampliado por herboristas, monges e médicos.' },
  { id:'h4', label:'Séc. XIX · princípios ativos', detail:'Com o avanço da ciência, muitos princípios ativos foram isolados de plantas (como morfina, quinina e salicina), dando origem aos primeiros medicamentos modernos.' },
  { id:'h5', label:'1978 · OMS reconhece', detail:'A fitoterapia foi oficialmente reconhecida pela Organização Mundial da Saúde (OMS) em 1978.' },
  { id:'h6', label:'2006 · PNPIC / PNPMF', detail:'A fitoterapia foi incorporada ao Sistema Único de Saúde com a criação da Política Nacional de Práticas Integrativas e Complementares no SUS (PNPIC) e da Política Nacional de Plantas Medicinais e Fitoterápicos (PNPMF), ampliando o acesso a terapias naturais e promovendo o uso seguro dos recursos da biodiversidade brasileira.' }
];

const RISKS = [
  { id:'r1', title:'Intoxicações graves', detail:'Espécies como espirradeira, confrei, cabacinha e comigo-ninguém-pode podem causar intoxicações em doses elevadas ou uso prolongado.' },
  { id:'r2', title:'Plantas mofadas', detail:'Podem conter aflatoxinas, com potencial cancerígeno - devem ser sempre descartadas.' }
];

const PROTOCOL = [
  { id:'p1', label:'Acolhimento', detail:'Considerado a "alma" da roda de TCI: os participantes são recebidos de forma acolhedora, criando um ambiente seguro e de confiança. Inclui um momento de celebração e a explicação das regras de condução da roda.' },
  { id:'p2', label:'Inquietação', detail:'Os participantes apresentam suas inquietações, dificuldades e desafios; a partir dessas falas, o grupo escolhe democraticamente um tema para ser trabalhado na sessão.' },
  { id:'p3', label:'Contextualização', detail:'O terapeuta comunitário ajuda a contextualizar o problema apresentado, incentivando os participantes a explorarem suas raízes e implicações, com a técnica de "desfocar o problema".' },
  { id:'p4', label:'Partilha', detail:'Os membros do grupo compartilham suas próprias experiências e soluções relacionadas ao tema, com a pergunta-guia: "Quem já viveu algo parecido e o que fez para superar?"' },
  { id:'p5', label:'Finalização', detail:'A sessão é encerrada com agradecimentos à presença e coragem de todos e um ritual simbólico (músicas, poemas, gestos), consolidando os aprendizados e o sentimento de pertencimento.' },
  { id:'p6', label:'Apreciação', detail:'Após o término da roda, os terapeutas realizam uma apreciação para avaliar os resultados e possibilidades de melhora.' }
];

const ACS_ACTIONS = [
  'Identificar demandas emocionais e sociais durante as visitas domiciliares',
  'Convidar e mobilizar a comunidade para as rodas de TCI',
  'Apoiar a organização das rodas, definindo local e horário e realizando a divulgação',
  'Estimular o protagonismo comunitário, valorizando histórias de superação',
  'Acompanhar famílias vulneráveis, encaminhando-as para a TCI como espaço de apoio',
  'Aproximar-se da comunidade com escuta e diálogo qualificados',
  'Identificar sofrimentos associados às condições de moradia, desemprego, violência ou abandono',
  'Sugerir temas de saúde ambiental e coletiva nas rodas',
  'Estimular o cuidado coletivo do ambiente, conectando saúde emocional e saúde ambiental'
];

const REF_CATEGORIES = [
  {
    id:'legal', icon:'⚖', color:'#03503d', title:'Marco Legal e Normativo do SUS',
    description:'Portarias e políticas nacionais que fundamentam juridicamente as práticas trabalhadas nesta unidade.',
    docs:[
      { type:'Política Nacional', year:'2015', title:'PNPIC - Política Nacional de Práticas Integrativas e Complementares no SUS (2ª edição)', source:'Ministério da Saúde · Documento-base da política, 2006/2015', description:'Documento oficial que institui a PNPIC, referenciado na seção "Para aprofundar" da Aula 4.', file:'./assets/documents/unidade-2/pnpic-2ed-2015.pdf', anchor:'#aula4-aprofundar', anchorLabel:'Aula 4 · Para aprofundar' },
      { type:'Política Nacional', year:'2006', title:'Política Nacional de Plantas Medicinais e Fitoterápicos (PNPMF)', source:'Ministério da Saúde · Documento-base da política, 2006', description:'Institui a PNPMF, referenciada na caixa "Anote" da Aula 1.', file:'./assets/documents/unidade-2/pnpmf-2006.pdf', anchor:'#anote-pnpmf', anchorLabel:'Aula 1 · Anote' },
      { type:'Política e Programa', year:'2016', title:'Política e Programa Nacional de Plantas Medicinais e Fitoterápicos', source:'Ministério da Saúde, 2016', description:'Diretrizes para ampliar o acesso seguro a plantas medicinais e fitoterápicos, referenciada na caixa "Saiba mais" da Aula 1.', file:'./assets/documents/unidade-2/politica-programa-plantas-2016.pdf', anchor:'#saiba-mais-plantas', anchorLabel:'Aula 1 · Saiba mais' },
      { type:'Portaria', year:'886/2010', title:'Portaria nº 886/2010 - Farmácia Viva no âmbito do SUS', source:'Ministério da Saúde · 20/05/2010', description:'Regulamenta o Programa Farmácia Viva, citado no Resumo da Aula 1 junto ao papel do farmacêutico.', file:'./assets/documents/unidade-2/portaria-886-2010-farmacia-viva.pdf', anchor:'#resumo-aula1', anchorLabel:'Aula 1 · Resumo' }
    ]
  },
  {
    id:'apoio', icon:'📖', color:'#5b9b8a', title:'Materiais de Apoio e Consulta',
    description:'Cadernos, guias e textos complementares que embasam o conteúdo de cada aula desta unidade.',
    docs:[
      { type:'Caderno de Atenção Básica', year:'-', title:'Práticas Integrativas e Complementares: Plantas Medicinais e Fitoterapia na Atenção Básica', source:'Ministério da Saúde', description:'Orientações práticas sobre plantas medicinais e fitoterapia na Atenção Básica, base da Aula 1.', file:'./assets/documents/unidade-2/caderno-atencao-basica-plantas.pdf', anchor:'#aula1', anchorLabel:'Aula 1' },
      { type:'Glossário', year:'2018', title:'Texto Complementar - Glossário Temático de PICS', source:'Ministério da Saúde · Série Terminologia da Saúde', description:'Reúne os termos e definições de PICS citados nas Aulas 2 e 3, como as definições de MTC e TCI.', file:'./assets/documents/unidade-2/glossario-pics.pdf', anchor:'#aula2-glossario', anchorLabel:'Aula 2 · Glossário' },
      { type:'Texto Complementar', year:'-', title:'Texto Complementar - Tai Chi Chuan', source:'Material de apoio da unidade', description:'Aprofunda origem, princípios e benefícios do Tai Chi Chuan, tema da Aula 2.', file:'./assets/documents/unidade-2/texto-tai-chi-chuan.pdf', anchor:'#tai-chi-chuan', anchorLabel:'Aula 2 · Tai Chi Chuan' },
      { type:'Guia / E-book', year:'2025', title:'Guia Prático de Implantação da Terapia Comunitária Integrativa (TCI-Ebook)', source:'ABRATECOM', description:'Orientações práticas para implantação de rodas de TCI, referenciado na caixa "Importante" da Aula 3.', file:'./assets/documents/unidade-2/guia-tci-ebook.pdf', anchor:'#importante-tci', anchorLabel:'Aula 3 · Importante' }
    ]
  }
];

const QUIZ = [
  { correctIndex: 3, feedback:'Reveja: o uso inadequado, em doses elevadas ou por tempo prolongado, pode causar intoxicações e efeitos adversos - segurança no uso de plantas medicinais exige orientação profissional.', question:'Sobre os riscos e cuidados no uso de plantas medicinais, assinale a alternativa correta:', options:[
    'a) Todas as plantas medicinais são seguras, mesmo quando usadas por longos períodos.',
    'b) Misturar várias ervas em um único chá aumenta a eficácia e reduz os riscos à saúde.',
    'c) Gestantes podem usar plantas medicinais livremente, por se tratarem de produtos naturais.',
    'd) O uso inadequado, em doses elevadas ou por tempo prolongado, pode causar intoxicações e efeitos adversos.',
    'e) Plantas mofadas podem ser utilizadas normalmente após fervura.'
  ]},
  { correctIndex: 2, feedback:'Reveja: a fitoterapia é o uso terapêutico de plantas medicinais com base em conhecimentos tradicionais e científicos.', question:'A fitoterapia é definida como:', options:[
    'a) O uso de qualquer produto natural sem comprovação científica.',
    'b) Uma prática que utiliza exclusivamente medicamentos sintéticos.',
    'c) O uso terapêutico de plantas medicinais com base em conhecimentos tradicionais e científicos.',
    'd) É uma prática restrita à Medicina Tradicional Chinesa (MTC).',
    'e) Um tratamento que substitui todos os medicamentos convencionais.'
  ]},
  { correctIndex: 2, feedback:'Reveja: o Lian Gong em 18 Terapias tem como principal objetivo prevenir e aliviar dores musculoesqueléticas por meio de movimentos terapêuticos.', question:'O Lian Gong em 18 Terapias tem como principal objetivo:', options:[
    'a) Aumentar a força muscular para atletas de alto rendimento.',
    'b) Tratar doenças apenas por meio de medicamentos naturais.',
    'c) Prevenir e aliviar dores musculoesqueléticas por meio de movimentos terapêuticos.',
    'd) Promover apenas o relaxamento mental, sem efeitos físicos.',
    'e) Ser uma prática religiosa da Medicina Tradicional Chinesa.'
  ]},
  { correctIndex: 1, feedback:'Reveja: Tai Chi e Qi Gong têm em comum a ênfase na integração entre movimento, respiração e concentração.', question:'O Tai Chi e o Qi Gong, práticas da Medicina Tradicional Chinesa, têm em comum:', options:[
    'a) Movimentos rápidos e extenuantes.',
    'b) Ênfase na integração entre movimento, respiração e concentração.',
    'c) Uso obrigatório de equipamentos específicos.',
    'd) Aplicação exclusiva em pessoas jovens.',
    'e) Finalidade apenas estética.'
  ]},
  { correctIndex: 2, feedback:'Reveja: a TCI tem como principal objetivo fortalecer vínculos comunitários e promover apoio emocional coletivo.', question:'A Terapia Comunitária Integrativa (TCI) tem como principal objetivo:', options:[
    'a) Diagnosticar e medicar transtornos psicológicos.',
    'b) Substituir o acompanhamento profissional em saúde mental.',
    'c) Fortalecer vínculos comunitários e promover apoio emocional coletivo.',
    'd) Resolver conflitos por meio de orientações individuais.',
    'e) Trabalhar apenas com pessoas em sofrimento grave.'
  ]}
];

const LIAN_GONG_CARDS = [
  { id:'lg1', part:'1ª - Parte Anterior', title:'Lian Gong Qian Shi Ba Fa', detail:'18 exercícios para prevenir e tratar dores no corpo: Série 1 pescoço e ombros · Série 2 costas e lombar · Série 3 glúteos e pernas.' },
  { id:'lg2', part:'2ª - Parte Posterior', title:'Lian Gong Hou Shi Ba Fa', detail:'18 exercícios para articulações, tenossinovites e órgãos internos: Série 4 articulações · Série 5 tendões · Série 6 órgãos internos.' },
  { id:'lg3', part:'3ª - Lian Gong Shi Ba Fa Xu Ji', title:'Também chamada "I Qi Gong"', detail:'Continuação do Lian Gong em 18 Terapias, para prevenção e tratamento da bronquite crônica e da debilidade funcional do coração e dos pulmões.' }
];

export const unitTwoQuestions = QUIZ;

const escapeText = (value) => String(value).replace(/[&<>"']/g, (character) => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[character]));

function timeline(items, label, illustration = '') {
    return `<pics-horizontal-timeline class="u2-timeline" aria-label="${label}"><ol class="pics-horizontal-timeline__events" data-timeline-events>${items.map((item, index) => `<li data-timeline-event data-label="${escapeText(item.label)}"><article><p class="u2-timeline__index">${String(index + 1).padStart(2, '0')}</p><h4>${escapeText(item.label)}</h4><p>${escapeText(item.detail)}</p>${index === 0 ? illustration : ''}</article></li>`).join('')}</ol></pics-horizontal-timeline>`;
}

function riskDetails() {
    return `<div class="u2-details">${RISKS.map((risk) => `<details open><summary>${escapeText(risk.title)}</summary><p>${escapeText(risk.detail)}</p></details>`).join('')}</div>`;
}

function lianGongParts() {
    return `<div class="u2-parts">${LIAN_GONG_CARDS.map((card, index) => `<details><summary><span class="u2-parts__number" aria-hidden="true">0${index + 1}</span><span><span class="u2-parts__part">${escapeText(card.part)}</span><strong>${escapeText(card.title)}</strong><span class="u2-parts__hint"><span>Clique para ver os detalhes</span><svg class="u2-parts__chevron" viewBox="0 0 16 16" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m4 6 4 4 4-4"/></svg></span></span></summary><p>${escapeText(card.detail)}</p></details>`).join('')}</div>`;
}

function communityActions() {
    return `<details class="u2-actions"><summary>Ver atividades que os ACS/ACE podem realizar</summary><ul>${ACS_ACTIONS.map((action) => `<li>${escapeText(action)}</li>`).join('')}</ul></details>`;
}

const referencePages = {'#aula4-aprofundar':5, '#anote-pnpmf':2, '#saiba-mais-plantas':2, '#resumo-aula1':2, '#aula1':2, '#aula2-glossario':3, '#tai-chi-chuan':3, '#importante-tci':4};

function referenceLibrary() {
    return `<div class="u2-library">${REF_CATEGORIES.map((category) => `<details open><summary><span class="u2-library__category">${escapeText(category.title)}</span><span class="u2-library__count">${category.docs.length} documentos</span></summary><p class="u2-library__description">${escapeText(category.description)}</p><div>${category.docs.map((document, index) => `<article class="u2-library__document"><span class="u2-library__number" aria-hidden="true">0${index + 1}</span><div><p class="u2-library__type">${escapeText(document.type)} · ${escapeText(document.year)}</p><h3>${escapeText(document.title)}</h3><p class="u2-library__source">${escapeText(document.source)}</p><p>${escapeText(document.description)}</p><div class="u2-library__links"><a class="u2-document-link" href="${escapeText(document.file)}" download>⬇ Baixar PDF</a><a class="u2-related-link" href="#/unidade/unidade-2/pagina/${referencePages[document.anchor]}" data-reading-destination="${document.anchor.slice(1)}">↳ ${escapeText(document.anchorLabel)}</a></div></div></article>`).join('')}</div></details>`).join('')}</div>`;
}

export const unitTwo = {
    slug: 'unidade-2',
    eyebrow: 'Unidade 2',
    title: 'Práticas integradas à atuação dos ACS e ACE – Parte I',
    bannerTitle: 'Unidade 2',
    bannerSubtitle: 'Práticas integradas à atuação dos ACS e ACE – Parte I',
    menuTitle: 'Conteúdo da Unidade 2',
    pages: [
        {
            title: "Seja bem-vindo à Unidade 2!",
            className: "pagina-abertura-unidade-2",
            html: `<section class="u2-opening" aria-labelledby="u2-abertura-titulo"><div class="u2-opening__copy"><header class="u2-heading"><h2 id="u2-abertura-titulo">Seja bem-vindo à Unidade 2!</h2></header><div class="u2-prose"><p>Nesta unidade, você conhecerá algumas Práticas Integrativas e Complementares em Saúde que dialogam com o cuidado desenvolvido no território. Ao longo dos estudos, você compreenderá as características, as possibilidades de aplicação e os cuidados relacionados a cada prática. Também refletirá sobre como os Agentes Comunitários de Saúde (ACS) e os Agentes de Combate às Endemias (ACE) podem orientar a população, reconhecer saberes presentes na comunidade e apoiar ações de promoção da saúde, respeitando os limites de sua atuação profissional e os critérios de segurança. Ao final, você estará preparado para identificar possibilidades de integração dessas práticas às ações realizadas no território, contribuindo para o autocuidado, o bem-estar e o fortalecimento do vínculo entre a comunidade e as equipes de saúde.</p></div></div><figure class="u2-opening__image" aria-labelledby="u2-abertura-figura-titulo" aria-describedby="u2-abertura-figura-legenda">
                    <p id="u2-abertura-figura-titulo" class="u2-opening__figure-title">Figura 1 - Agentes de saúde conversam com moradores sobre plantas medicinais e o cuidado na comunidade.</p>
                    <img src="./assets/images/unidades/unidade-02.webp" width="1672" height="940" alt="Dois agentes de saúde conversam com uma moradora e uma criança junto a uma mesa com plantas medicinais." decoding="async">
                    <figcaption id="u2-abertura-figura-legenda">Imagem gerada por IA - ChatGPT 6.1 Terra</figcaption>
                </figure></section><nav class="u2-unit-route" aria-label="Aulas da unidade"><a href="#/unidade/unidade-2/pagina/2"><span>01</span>Plantas medicinais e fitoterapia</a><a href="#/unidade/unidade-2/pagina/3"><span>02</span>Práticas corporais da Medicina Tradicional Chinesa</a><a href="#/unidade/unidade-2/pagina/4"><span>03</span>Terapia Comunitária Integrativa</a><a href="#/unidade/unidade-2/pagina/5"><span>04</span>Cuidar da Saúde no Território: Saberes que se Encontram</a></nav>`,
        },
        {
            title: "Plantas medicinais e fitoterapia: uso seguro, orientações básicas, riscos do uso inadequado",
            className: "pagina-plantas-unidade-2",
            html: `<div class="u2-lesson" id="aula1"><header class="u2-heading"><p class="pics-section-kicker">Aula 1</p><h2 id="u2-plantas-titulo">Plantas medicinais e fitoterapia: uso seguro, orientações básicas, riscos do uso inadequado</h2></header><nav class="u2-reading-nav" aria-label="Nesta aula"><button type="button" data-reading-target="u2-historia-plantas">História das plantas medicinais e fitoterapia</button><button type="button" data-reading-target="u2-cultivo">Cultivo e coleta seguros</button><button type="button" data-reading-target="u2-riscos">Riscos do uso inadequado</button><button type="button" data-reading-target="resumo-aula1">Resumo</button></nav><div class="u2-prose"><p>Caro cursista, nesta unidade abordaremos o tema das plantas medicinais e da fitoterapia, destacando orientações para o uso seguro, recomendações essenciais e os principais riscos associados ao uso inadequado.</p></div><figure class="u2-quotation"><blockquote><p>“A diferença entre o remédio e o veneno está na dose.”</p></blockquote><figcaption>- Paracelso, médico e alquimista alemão (1493–1541)</figcaption></figure><div class="u2-prose"><p>Embora o uso de plantas com fins medicinais seja uma prática ancestral e culturalmente consolidada, é importante ressaltar que as plantas contêm compostos químicos potentes, capazes de causar efeitos adversos quando empregadas sem a devida orientação. Assim, acreditamos ser necessário considerar essa afirmação e discutir de forma séria sobre as plantas medicinais e os fitoterápicos, destacando sua evolução histórica, importância terapêutica e riscos associados à automedicação.</p></div><h3 class="u2-chapter" id="u2-historia-plantas">História das plantas medicinais e fitoterapia</h3><div class="u2-prose"><p>O uso de plantas medicinais acompanha a humanidade desde a Pré-História. Registros arqueológicos mostram que civilizações antigas, como egípcios, chineses, indianos e povos mesopotâmicos, já utilizavam ervas para tratar doenças e aliviar sintomas.</p>
<p>Na Grécia Antiga, Hipócrates e, posteriormente, Dioscórides sistematizaram o conhecimento medicinal das plantas, influenciando a prática médica por séculos. Ao longo da Idade Média e do Renascimento, o conhecimento botânico continuou sendo preservado e ampliado por herboristas, monges e médicos.</p>
<p>Os chineses também contribuíram para a sistematização desse conhecimento, uma vez que grande parte da história da cura da humanidade está vinculada às plantas medicinais. O herborista chinês Shen Nung realizou o registro mais antigo de todos, o Pen Ts'ao, de 2800 a.C., narrando o uso de inúmeras plantas medicinais na cura de diversas doenças.</p>
<p>Desde aproximadamente 2500 a.C., a Índia consolidou-se como um polo pioneiro no comércio de drogas vegetais, deixando um legado fundamental através dos sábios "Váidia" na região do Vale do Rio Indo. Esse conhecimento expandiu-se paralelamente ao florescimento da atividade científica no mundo árabe, que incorporou e aprimorou os saberes indianos. Contudo, foi a partir das grandes descobertas geográficas e da abertura das rotas marítimas para as Índias e Américas, no final do século XV, que o estudo dos fitofármacos entrou em uma nova era: o contato com espécies como o café, o chá preto e o coco não apenas diversificou o catálogo botânico, mas deu início a uma nova era para os estudos fitofármacos.</p>
<p>Com o avanço da ciência no século XIX, muitos princípios ativos foram isolados de plantas (como morfina, quinina e salicina), dando origem aos primeiros medicamentos modernos. Ainda assim, o uso tradicional de plantas continuou forte em várias culturas, especialmente em regiões de grande biodiversidade, como a Amazônia e a Caatinga no Brasil.</p></div>${timeline(HISTORY, 'História das plantas medicinais e fitoterapia')}<div class="u2-prose"><p>A fitoterapia foi oficialmente reconhecida pela Organização Mundial da Saúde (OMS) em 1978 e, posteriormente, incorporada ao Sistema Único de Saúde, especialmente em 2006, com a criação da Política Nacional de Práticas Integrativas e Complementares no SUS (PNPIC) e da Política Nacional de Plantas Medicinais e Fitoterápicos (PNPMF). Essas iniciativas visam ampliar o acesso a terapias naturais, valorizar os saberes tradicionais e promover o uso seguro dos recursos da biodiversidade brasileira.</p></div><aside class="pics-callout u2-callout" id="anote-pnpmf"><img src="./assets/images/icones-de-conteudo/anote-icon.svg" alt="" width="64" height="64" aria-hidden="true" loading="lazy" decoding="async"><div class="u2-callout__copy">
        
          
        
        <p>Anote</p>
        <p>A Política Nacional de Plantas Medicinais e Fitoterápicos, instituída em 2006, representa um marco na organização das ações voltadas às plantas medicinais e aos fitoterápicos no Brasil.</p>
        <p>Guarde essa referência: ela antecede e orienta o desenvolvimento de ações e programas posteriores, contribuindo para a valorização dos conhecimentos tradicionais, o uso seguro e racional desses recursos e sua integração às políticas públicas de saúde.</p>
        <div class="u2-summary-downloads">
          <a class="u2-summary-download" href="./assets/documents/unidade-2/pnpmf-2006.pdf" download="pnpmf-2006.pdf">
            <span class="u2-summary-download__icon" aria-hidden="true">⬇</span>
            <span class="u2-summary-download__copy">
              <span class="u2-summary-download__title">Baixar PDF - PNPMF (2006)</span>
              <span class="u2-summary-download__format">PDF</span>
            </span>
          </a>
        </div>
      </div></aside><aside class="pics-callout u2-callout" id="saiba-mais-plantas"><img src="./assets/images/icones-de-conteudo/saiba-mais-plantas-icon.svg" alt="" width="64" height="64" aria-hidden="true" loading="lazy" decoding="async"><div class="u2-callout__copy">
        
          
        
        <p>Saiba mais</p>
        <p>Quer compreender melhor como as plantas medicinais e os fitoterápicos estão inseridos nas políticas públicas de saúde? A Política e o Programa Nacional de Plantas Medicinais e Fitoterápicos apresentam diretrizes para ampliar o acesso seguro e o uso racional desses recursos, valorizando os conhecimentos tradicionais, a biodiversidade brasileira, a pesquisa e sua inserção no Sistema Único de Saúde (SUS).</p>
        <p>Aproveite para conhecer o documento e entender como essas diretrizes orientam ações relacionadas às plantas medicinais e à fitoterapia no Brasil.</p>
        <div class="u2-summary-downloads">
          <a class="u2-summary-download" href="./assets/documents/unidade-2/politica-programa-plantas-2016.pdf" download="politica-programa-plantas-2016.pdf">
            <span class="u2-summary-download__icon" aria-hidden="true">⬇</span>
            <span class="u2-summary-download__copy">
              <span class="u2-summary-download__title">Baixar PDF - Política e Programa (2016)</span>
              <span class="u2-summary-download__format">PDF</span>
            </span>
          </a>
        </div>
      </div></aside><h3 class="u2-chapter" id="u2-cultivo">Cultivo e coleta seguros</h3><div class="u2-prose"><p>As plantas medicinais podem ser cultivadas em diversos arranjos tecnológicos: hortas domiciliares, jardins medicinais, jardins terapêuticos em UBS, hortos medicinais, farmácias vivas, entre outros, unindo os conhecimentos tradicionais (populares) e científicos na promoção da saúde e do bem-estar. Geralmente, utilizam-se espécies nativas da região ou plantas adaptadas, sendo fundamental conhecer o momento adequado para coletá-las e a forma de preparo.</p>
<p>A coleta deve considerar a parte da planta que será utilizada e o período do dia mais propício, a fim de garantir sua melhor qualidade terapêutica, com a planta em sua maior concentração de princípios ativos. A segurança no uso de fitoterápicos começa na origem: antes da colheita, é fundamental certificar-se da procedência e das condições ambientais do local, seja em cultivos domésticos ou em espécies silvestres. Deve-se evitar rigorosamente a coleta em calçadas, margens de estradas, locais próximos a fossas ou áreas com circulação de animais, devido ao risco de contaminação por poluentes e dejetos. Após a coleta, as plantas devem ser lavadas em água corrente para remoção de impurezas; recomenda-se ainda priorizar as partes vegetais mais distantes do solo, como estratégia adicional para reduzir a carga de contaminantes.</p></div><aside class="pics-callout u2-callout u2-callout--attention"><img src="./assets/images/icones-de-conteudo/atencao-icon.png" alt="" width="1254" height="1254" aria-hidden="true" loading="lazy" decoding="async"><div class="u2-callout__copy">
        
          
        
        <p>Atenção</p>
        <p>Certifique-se de que está coletando a planta correta.</p>
      </div></aside>${plantSafetyCarousel()}<div class="u2-prose"><p>Os melhores horários para a coleta são pela manhã, logo após a completa evaporação do orvalho, e no final da tarde em dias muito ensolarados. É importante evitar colher plantas ainda úmidas por orvalho ou chuva, pois a presença de água favorece processos de fermentação e o aparecimento de bolores e fungos, comprometendo a qualidade do material coletado. As flores devem ser colhidas quando estiverem prestes a se abrir. As estações de outono e inverno são as mais indicadas para a coleta de raízes e rizomas, pois é nesse período que a planta concentra maior quantidade de princípios ativos. Para evitar perdas, a secagem deve ser iniciada no mesmo dia da colheita, em local arejado e protegido do sol direto, descartando-se folhas danificadas, furadas, mofadas ou com presença de insetos.</p>
<p>Para um uso seguro, é fundamental conhecer corretamente a planta, a parte utilizada, a dose adequada e a forma de preparo. As plantas devem estar sempre limpas, secas e bem armazenadas, em local protegido da luz, da umidade, de insetos e de qualquer tipo de contaminação. Para o preparo dos remédios caseiros, recomenda-se o uso de recipientes de vidro, vasilhas esmaltadas ou inox; o alumínio deve ser evitado.</p>
<p>Também é importante não utilizar ervas em excesso, "chá não é água". O uso deve ser ainda mais cauteloso em gestantes, crianças e em pessoas em tratamento com medicamentos, especialmente sem orientação adequada. As orientações básicas para o uso seguro incluem escolher corretamente a parte da planta com utilidade medicinal (folha, flor, casca, fruto, semente ou raiz) e observar a quantidade utilizada, adotando medidas adequadas, por exemplo, 1 colher de chá para 1 copo de água.</p>
<p>No caso de folhas, flores, caules finos e plantas aromáticas, o preparo deve ser feito por infusão, evitando ferver esses materiais; chás preparados não devem ser consumidos após 24 horas. Para partes vegetais de consistência rígida, como raízes, cascas (entrecascas) e sementes duras, o método indicado é a decocção: ferver o material vegetal em recipiente tampado por até 15 minutos, deixando o líquido esfriar adequadamente antes do consumo, para garantir a extração eficiente dos princípios ativos. As plantas devem ser corretamente identificadas e, preferencialmente, adquiridas com rótulo contendo nome, data e indicação de uso.</p></div><h3 class="u2-chapter" id="u2-riscos">Riscos do uso inadequado</h3>${riskDetails()}<div class="u2-prose"><p>É importante e necessário que o ACS e o ACE trabalhem de forma integrada com os farmacêuticos, evitando possíveis equívocos nas orientações e prescrições.</p></div><aside class="pics-callout u2-callout" id="resumo-aula1"><img src="./assets/images/icones-de-conteudo/material-complementar-icon.png" alt="" width="1254" height="1254" aria-hidden="true" loading="lazy" decoding="async"><div class="u2-callout__copy">
        
          
        
        <p>Resumo</p>
        <p>Nesta unidade, os cursistas exploraram o histórico do uso de plantas medicinais, desde as civilizações antigas até sua integração nas políticas públicas de saúde, como a PNPIC e a PNPMF. Discutiu-se a relevância da convergência entre o conhecimento científico e o tradicional, enfatizando o papel essencial do farmacêutico na orientação e no uso racional de fitoterápicos. Foram abordados cuidados fundamentais na coleta das plantas - horários, partes, condições climáticas e momento ideal de desenvolvimento - além de orientações práticas para preparo e armazenamento (higiene, secagem imediata, recipientes adequados e controle das quantidades). Por fim, o módulo alertou sobre os riscos do uso inadequado: intoxicações, erros de identificação, presença de mofo e aflatoxinas, interações medicamentosas, dosagens excessivas e misturas imprevisíveis, reforçando a importância da identificação correta das espécies e da aquisição com rótulos informativos contendo nome, data e finalidade de uso.</p>
        
        <div class="u2-summary-downloads" role="group" aria-label="Materiais complementares para baixar">
          <a class="u2-summary-download" href="./assets/documents/unidade-2/caderno-atencao-basica-plantas.pdf" download="caderno-atencao-basica-plantas.pdf">
            <span class="u2-summary-download__icon" aria-hidden="true">⬇</span>
            <span class="u2-summary-download__copy">
              <span class="u2-summary-download__title">Baixar Caderno de Atenção Básica</span>
              <span class="u2-summary-download__format">PDF</span>
            </span>
          </a>
          <a class="u2-summary-download" href="./assets/documents/unidade-2/portaria-886-2010-farmacia-viva.pdf" download="portaria-886-2010-farmacia-viva.pdf">
            <span class="u2-summary-download__icon" aria-hidden="true">⬇</span>
            <span class="u2-summary-download__copy">
              <span class="u2-summary-download__title">Baixar Portaria 886/2010 (Farmácia Viva)</span>
              <span class="u2-summary-download__format">PDF</span>
            </span>
          </a>
        </div>
        
      </div></aside><aside class="pics-callout u2-callout u2-callout--reflection"><img src="./assets/images/icones-de-conteudo/dialogando-com-pratica-icon.png" alt="" width="1254" height="1254" aria-hidden="true" loading="lazy" decoding="async"><div class="u2-callout__copy">
        
          
        
        <p>Reflita</p>
        <p>Como equilibrar os saberes tradicionais sobre plantas medicinais com a necessidade de orientação científica para garantir o uso seguro e eficaz dessas práticas?</p>
        <p>Quais estratégias podem ser adotadas para reduzir a automedicação com plantas medicinais e prevenir riscos como intoxicações, interações medicamentosas e uso incorreto das espécies?</p>
      </div></aside></div>`,
        },
        {
            title: "Práticas corporais da Medicina Tradicional Chinesa: Lian Gong em 18 Terapias, Tai Chi e Qi Gong",
            className: "pagina-mtc-unidade-2",
            html: `<div class="u2-lesson" id="aula2"><header class="u2-heading"><p class="pics-section-kicker">Aula 2</p><h2 id="u2-mtc-titulo">Práticas corporais da Medicina Tradicional Chinesa: Lian Gong em 18 Terapias, Tai Chi e Qi Gong</h2></header><nav class="u2-reading-nav" aria-label="Nesta aula"><button type="button" data-reading-target="u2-lian-gong">Lian Gong em 18 Terapias</button><button type="button" data-reading-target="tai-chi-chuan">Tai Chi Chuan</button><button type="button" data-reading-target="u2-qi-gong">Qi Gong</button></nav><div class="u2-prose"><p>Caro cursista, nesta unidade abordaremos o tema das práticas corporais da Medicina Tradicional Chinesa (MTC), mais especificamente o Lian Gong em 18 Terapias, o Tai Chi e o Qi Gong.</p>
<p>Segundo o Glossário Temático das PICS, lançado pelo Ministério da Saúde em 2018, a Medicina Tradicional Chinesa é uma "abordagem terapêutica milenar, de origem chinesa, que tem a teoria do yin-yang e a teoria dos cinco elementos como bases fundamentais para avaliar o estado energético e orgânico do indivíduo, na inter-relação harmônica entre as partes, visando tratar quaisquer desequilíbrios em sua integralidade". Para construir os diagnósticos, a MTC utiliza uma anamnese integrativa e também procedimentos terapêuticos, dentre eles as práticas corporais.</p></div><div class="u2-prose" id="aula2-glossario"><a href="./assets/documents/unidade-2/glossario-pics.pdf" download class="u2-document-link">⬇ Baixar Glossário Temático de PICS</a></div><h3 class="u2-chapter" id="u2-lian-gong">Lian Gong em 18 Terapias</h3><div class="u2-prose"><p>Esta ginástica foi desenvolvida na China pelo Dr. Zhuang Yuen Ming, médico ortopedista da Tradicional Medicina Chinesa (TMC), na década de 60. Dr. Zhuang atendia, com mais 25 médicos, em um hospital de Shangai, e notou que a partir da década de 60 aumentou o número de casos de dores musculares e articulares de seus pacientes, em sua maioria trabalhadores de fábricas e escritórios da região - relacionado à mudança da economia chinesa de rural para industrial e seus desdobramentos para o corpo dos indivíduos envolvidos nessa transição.</p>
<p>Baseado no Tui Na, milenar arte fisioterápica chinesa, e na tradição dos trabalhos corporais chineses, o Dr. Zhuang sintetizou, em um primeiro momento, um conjunto de 18 exercícios que atuassem no corpo humano, da coluna cervical aos dedos dos pés - com 12 minutos diários de exercícios, uma pessoa pode prevenir-se da maioria dos problemas decorrentes de má postura ou de movimentos agressivos à lógica do corpo humano.</p>
<p>Posteriormente foram elaboradas mais duas sequências de 18 movimentos cada, ampliando as possibilidades terapêuticas da prática, com exercícios para as articulações e tendões e para o fortalecimento do coração e pulmão. Cada parte de 18 exercícios leva aproximadamente 12 minutos para ser realizada.</p></div>${lianGongParts()}<div class="u2-prose"><p>O Lian Gong foi introduzido no Brasil em 1987 por Maria Lúcia Lee, professora de filosofia e artes corporais chinesas. A seu convite, o Dr. Zhuang visitou o Brasil duas vezes, em 1997 e 1999, realizando cursos de aperfeiçoamento na técnica. O Ministério da Saúde incluiu o Lian Gong em 18 Terapias entre as práticas da MTC a serem oferecidas à população pelo SUS, através da Portaria nº 971, de 3 de maio de 2006.</p></div><section class="u2-benefits" data-content-slider><h4 class="u2-benefits__title">Benefícios do Lian Gong em 18 Terapias</h4><div class="u2-benefits__tabs" role="tablist" aria-label="Benefícios do Lian Gong"><button type="button" role="tab" id="u2-benefit-tab-0" aria-controls="u2-benefit-panel-0" data-slide-to="0">1. Movimentos rítmicos</button><button type="button" role="tab" id="u2-benefit-tab-1" aria-controls="u2-benefit-panel-1" data-slide-to="1">2. Cadeias musculares</button><button type="button" role="tab" id="u2-benefit-tab-2" aria-controls="u2-benefit-panel-2" data-slide-to="2">3. Complementação física</button><button type="button" role="tab" id="u2-benefit-tab-3" aria-controls="u2-benefit-panel-3" data-slide-to="3">4. Redução do estresse</button><button type="button" role="tab" id="u2-benefit-tab-4" aria-controls="u2-benefit-panel-4" data-slide-to="4">5. Cuidado integral</button></div><div class="u2-benefits__viewport"><article class="u2-benefit" data-content-slide role="tabpanel" id="u2-benefit-panel-0" aria-labelledby="u2-benefit-tab-0"><img src="./assets/images/unidades/unidade-02/lian-gong-beneficio-1.svg" alt="Movimentos rítmicos e terapêuticos" loading="lazy" decoding="async"><div class="u2-benefit__copy"><p class="pics-section-kicker">Benefício 1</p><h4>Movimentos rítmicos e terapêuticos</h4><p>Prática terapêutica chinesa de movimentos rítmicos; exercícios terapêuticos de alto nível.</p></div></article><article class="u2-benefit" data-content-slide role="tabpanel" id="u2-benefit-panel-1" aria-labelledby="u2-benefit-tab-1"><img src="./assets/images/unidades/unidade-02/lian-gong-beneficio-2.svg" alt="Trabalho das cadeias musculares" loading="lazy" decoding="async"><div class="u2-benefit__copy"><p class="pics-section-kicker">Benefício 2</p><h4>Trabalho das cadeias musculares</h4><p>Trabalha as cadeias musculares superficiais e as mais profundas.</p></div></article><article class="u2-benefit" data-content-slide role="tabpanel" id="u2-benefit-panel-2" aria-labelledby="u2-benefit-tab-2"><img src="./assets/images/unidades/unidade-02/lian-gong-beneficio-3.svg" alt="Complementação das atividades físicas" loading="lazy" decoding="async"><div class="u2-benefit__copy"><p class="pics-section-kicker">Benefício 3</p><h4>Complementação das atividades físicas</h4><p>Pode complementar qualquer modalidade esportiva que exija força, velocidade e impacto, e até a simples caminhada.</p></div></article><article class="u2-benefit" data-content-slide role="tabpanel" id="u2-benefit-panel-3" aria-labelledby="u2-benefit-tab-3"><img src="./assets/images/unidades/unidade-02/lian-gong-beneficio-4.svg" alt="Redução das tensões e do estresse" loading="lazy" decoding="async"><div class="u2-benefit__copy"><p class="pics-section-kicker">Benefício 4</p><h4>Redução das tensões e do estresse</h4><p>Ajuda a combater o estresse, considerada a porta de entrada das doenças.</p></div></article><article class="u2-benefit" data-content-slide role="tabpanel" id="u2-benefit-panel-4" aria-labelledby="u2-benefit-tab-4"><img src="./assets/images/unidades/unidade-02/lian-gong-beneficio-5.svg" alt="Cuidado físico, orgânico e emocional" loading="lazy" decoding="async"><div class="u2-benefit__copy"><p class="pics-section-kicker">Benefício 5</p><h4>Cuidado físico, orgânico e emocional</h4><p>Além de atuar no campo das doenças ósteo-musculares, atua nas disfunções orgânicas e é um ótimo instrumento no campo da psicologia.</p></div></article></div><div class="u2-slider-controls"><button type="button" data-slide-previous aria-label="Benefício anterior">←</button><span data-slide-status aria-live="polite"></span><button type="button" data-slide-next aria-label="Próximo benefício">→</button></div></section><h3 class="u2-chapter" id="tai-chi-chuan">Tai Chi Chuan</h3><div class="u2-prose"><p>Surgiu na China como arte marcial, mas ao longo do tempo destacou-se principalmente por seus benefícios terapêuticos. Suas origens remontam a sistemas antigos de movimentos inspirados na observação de animais, criados com o objetivo de promover a saúde, a circulação e a longevidade. O termo Tai Chi significa "O Supremo", representando a busca pela harmonia, pelo equilíbrio e pela integração com a natureza e o momento presente.</p></div><figure class="conteudo-figura u2-figure" aria-labelledby="u2-figura-7-titulo" aria-describedby="u2-figura-7-fonte"><p id="u2-figura-7-titulo" class="conteudo-figura-titulo">Figura 7 - Prática do Tai Chi Chuan: movimentos lentos e contínuos associados à respiração, ao equilíbrio e à atenção corporal.</p><div class="u2-figure__media"><img src="./assets/images/unidades/unidade-02/figura-tai-chi-chuan.png" alt="Grupo diverso pratica Tai Chi Chuan em um parque. Em primeiro plano, uma mulher realiza um movimento circular com os braços, enquanto linhas suaves representam a continuidade do gesto e a respiração." width="1672" height="941" loading="lazy" decoding="async"><button class="u2-zoom" type="button" data-reading-zoom aria-label="Ampliar imagem"><img src="./assets/images/icones-de-conteudo/lupa-mais-verde.png" width="1254" height="1254" alt="" aria-hidden="true"></button></div><figcaption id="u2-figura-7-fonte" class="conteudo-figura-fonte">Imagem gerada por IA - ChatGPT 6.1 Terra</figcaption></figure><div class="u2-prose"><p>Baseado nos princípios da MTC, o Tai Chi Chuan trabalha não apenas o corpo físico, mas também o sistema energético, por meio de movimentos lentos, contínuos e circulares associados à respiração profunda - por isso é frequentemente chamado de "acupuntura dos movimentos". Entre seus principais benefícios estão a melhora da saúde física, mental e energética, o aumento do equilíbrio, da coordenação e da concentração, além da redução do estresse e da ansiedade. A prática também auxilia no tratamento de condições como fibromialgia, tendinites e bursites, promovendo bem-estar, autocontrole, tranquilidade e qualidade de vida.</p></div><div class="u2-prose"><a href="./assets/documents/unidade-2/texto-tai-chi-chuan.pdf" download class="u2-document-link">⬇ Baixar Texto Complementar - Tai Chi Chuan</a></div><h3 class="u2-chapter" id="u2-qi-gong">Qi Gong</h3><div class="u2-prose"><p>Consiste em um conjunto de práticas corporais e meditativas originadas há mais de 5.000 anos, configurando-se como um componente relevante da MTC. Essas práticas são amplamente empregadas na promoção da saúde, no fortalecimento do bem-estar e na prevenção de fatores associados ao processo de adoecimento, articulando posturas corporais, movimentos e técnicas meditativas, visando à harmonização entre corpo, mente e espírito. A palavra Qi pode ser traduzida como energia, e Gong significa treinamento ou arte; assim, Qi Gong pode ser traduzido como "a arte do treinamento interior".</p>
<p>Na visão da Medicina Tradicional Chinesa, diferentemente da biomedicina praticada no Ocidente, não existe separação entre as questões fisiológicas e psicológicas - o comprometimento no fluxo do Qi é o que gera o processo de adoecimento.</p></div><figure class="conteudo-figura u2-figure" aria-labelledby="u2-figura-8-titulo" aria-describedby="u2-figura-8-fonte"><p id="u2-figura-8-titulo" class="conteudo-figura-titulo">Figura 8 - Prática coletiva de Qi Gong na Atenção Primária: movimentos, respiração, atenção corporal e fortalecimento dos vínculos comunitários.</p><div class="u2-figure__media"><img src="./assets/images/unidades/unidade-02/figura-qigong-atencao-primaria.png" alt="Profissional orienta um grupo diverso de adultos e idosos durante uma prática de Qi Gong em área arborizada próxima a uma unidade de saúde. Os participantes realizam movimentos suaves; uma mulher participa sentada em cadeira e um homem utiliza cadeira de rodas." width="1672" height="941" loading="lazy" decoding="async"><button class="u2-zoom" type="button" data-reading-zoom aria-label="Ampliar imagem"><img src="./assets/images/icones-de-conteudo/lupa-mais-verde.png" width="1254" height="1254" alt="" aria-hidden="true"></button></div><figcaption id="u2-figura-8-fonte" class="conteudo-figura-fonte">Imagem gerada por IA - ChatGPT 6.1 Terra</figcaption></figure><div class="u2-prose"><p>O Lian Gong, o Tai Chi e o Qi Gong são práticas corporais oriundas da MTC e estão incluídas na PNPIC. É importante ressaltar que, para além dos benefícios físicos e mentais individuais, essas práticas possuem um forte componente social: quando ofertadas de forma coletiva nos serviços de saúde, na Atenção Primária, funcionam como ferramentas de interação e fortalecimento de vínculos. Esses grupos não apenas promovem o bem-estar biopsicossocial, mas também combatem o isolamento, transformando o cuidado em um processo compartilhado e comunitário.</p>
<p>Estas práticas podem ser conduzidas por ACS e ACE, sendo importante que estejam capacitados para realizá-las de forma segura, proporcionando aos praticantes os benefícios físicos, mentais e sociais.</p></div><aside class="pics-callout u2-callout"><img src="./assets/images/icones-de-conteudo/material-complementar-icon.png" alt="" width="1254" height="1254" aria-hidden="true" loading="lazy" decoding="async"><div class="u2-callout__copy">
      
        
        <p>Resumo</p>
      
      <p>Lian Gong, Tai Chi Chuan e Qi Gong compartilham diversos princípios e fundamentos comuns, pois todos se originam da Medicina Tradicional Chinesa e têm como foco a promoção da saúde integral. As três práticas baseiam-se na ideia do Qi (energia vital), que circula pelo corpo por meio dos meridianos energéticos; os exercícios buscam desbloquear, harmonizar e fortalecer essa energia, prevenindo doenças e promovendo equilíbrio. Enfatizam a unidade entre movimento corporal, respiração consciente e atenção mental, com gestos lentos, contínuos e coordenados com a respiração.</p>
      <p>Utilizam movimentos suaves, rítmicos e de baixo impacto, tornando-se acessíveis a diferentes faixas etárias e condições físicas. Têm caráter preventivo e terapêutico, auxiliando no alívio de dores musculoesqueléticas, redução do estresse, melhora da postura, da flexibilidade, do equilíbrio e da qualidade de vida - associados à prática regular, com atenção plena e respeito aos limites do corpo, e não ao desempenho ou à competição. Atualmente, são reconhecidos como PICS, sendo utilizados no SUS para promoção, prevenção e cuidado integral.</p>
    </div></aside><aside class="pics-callout u2-callout u2-callout--reflection"><img src="./assets/images/icones-de-conteudo/dialogando-com-pratica-icon.png" alt="" width="1254" height="1254" aria-hidden="true" loading="lazy" decoding="async"><div class="u2-callout__copy">
      
        
        <p>Reflita</p>
      
      <p>Como as práticas corporais da Medicina Tradicional Chinesa (Lian Gong, Tai Chi Chuan e Qi Gong) podem contribuir para o autocuidado do ACS/ACE e para a promoção da saúde da comunidade no território em que atua?</p>
      <p>De que forma a integração entre movimento corporal, respiração e atenção, presentes nessas práticas, pode ajudar no manejo do estresse, das tensões do trabalho e na melhoria da qualidade de vida no cotidiano profissional do ACS/ACE?</p>
    </div></aside></div>`,
        },
        {
            title: "Terapia Comunitária Integrativa (TCI): escuta, acolhimento e fortalecimento comunitário",
            className: "pagina-tci-unidade-2",
            html: `<div class="u2-lesson" id="aula3"><header class="u2-heading"><p class="pics-section-kicker">Aula 3</p><h2 id="u2-tci-titulo">Terapia Comunitária Integrativa (TCI): escuta, acolhimento e fortalecimento comunitário</h2></header><nav class="u2-reading-nav" aria-label="Nesta aula"><button type="button" data-reading-target="u2-o-que-e-tci">O que é a Terapia Comunitária Integrativa</button><button type="button" data-reading-target="u2-protocolo">Protocolo da TCI: o passo a passo</button><button type="button" data-reading-target="u2-atuacao-tci">Como o ACS e o ACE podem atuar na TCI</button></nav><aside class="pics-callout u2-callout" id="aula3-objetivos"><img src="./assets/images/icones-de-conteudo/objetivos-aprendizagem-icon.svg" alt="" width="64" height="64" aria-hidden="true" loading="lazy" decoding="async"><div class="u2-callout__copy">
        
          
          <p>Ao final desta aula, o cursista deverá ser capaz de:</p>
        
        
          <p>Conceituar a Terapia Comunitária Integrativa (TCI), conhecer sua origem, seus benefícios e técnicas de utilização nos espaços de saúde.</p>
          <p>Reconhecer nos espaços de saúde possibilidades de participação da comunidade nas rodas de TCI.</p>
        
      </div></aside><div class="u2-prose"><p>Caro cursista, nesta unidade abordaremos o tema Terapia Comunitária Integrativa (TCI). De acordo com o Glossário Temático das PICS, lançado pelo Ministério da Saúde em 2018, a TCI é uma "prática terapêutica coletiva que envolve os membros da comunidade numa atividade de construção de redes sociais solidárias para promoção da vida e mobilização dos recursos e competências dos indivíduos, famílias e comunidades". Desde a publicação da Portaria Ministerial GM nº 849, de 27 de março de 2017, a TCI integra o rol de novas práticas institucionalizadas na PNPIC. Nela, "o saber produzido pela experiência de vida de cada um e o conhecimento tradicional são elementos fundamentais".</p></div><div class="u2-prose"><a href="./assets/documents/unidade-2/glossario-pics.pdf" download class="u2-document-link">⬇ Baixar Glossário Temático de PICS</a></div><h3 class="u2-chapter" id="u2-o-que-e-tci">O que é a Terapia Comunitária Integrativa</h3><div class="u2-prose"><p>A TCI é uma prática terapêutica coletiva, que pode ser utilizada para o público de todas as idades. Acontece em espaços abertos e envolve os membros da comunidade em atividades de construção de redes sociais solidárias para a promoção da vida e mobilização de recursos e competências dos indivíduos, famílias e comunidades.</p>
<p>A TCI surgiu na década de 1980, em Fortaleza, na comunidade do Pirambu, considerada a maior favela do estado do Ceará. Naquele contexto, a população vivenciava elevada vulnerabilidade social e a negação de direitos básicos, como saúde, segurança pública, acesso ao emprego e à geração de renda, estando inserida em um ambiente marcado pela baixa autoestima, profundas desigualdades sociais, insegurança e abandono.</p>
<p>É nesse cenário que Adalberto de Paula Barreto, psiquiatra, teólogo, antropólogo e professor da Universidade Federal do Ceará (UFC), a partir de sua experiência no atendimento a essa comunidade, observou que muitas pessoas buscavam o alívio de seus sofrimentos principalmente por meio da medicalização, frequentemente com pouca resolutividade. Percebeu, então, que a principal necessidade dessas pessoas era o acolhimento de seu sofrimento, a possibilidade de expressar suas dores e a valorização dos recursos existentes nelas mesmas e na própria comunidade para a superação de seus problemas. A partir dessas vivências surgiu a TCI, uma prática integrativa que valoriza o conhecimento popular, a experiência de vida de cada indivíduo, sua cultura e a herança de seus ancestrais, integrando o saber científico ao saber popular.</p></div><figure class="u2-quotation"><blockquote><p>“Quando a boca cala, os órgãos falam; e quando a boca fala, os órgãos saram.”</p></blockquote><figcaption>- Prof. Adalberto de Paula Barreto</figcaption></figure><div class="u2-prose"><p>O processo saúde/doença é compreendido além dos aspectos biológicos, sendo influenciado também por fatores do dia a dia, como o lugar onde a pessoa vive, o acesso ao lazer, às condições adequadas de moradia e trabalho, à alimentação saudável e ao transporte, além do estresse cotidiano, das desigualdades sociais, da pobreza e da exclusão social - assim como pelas características do território e o apoio social disponível (familiares, vizinhos, grupos de apoio). Nesse sentido, a TCI contribui para o enfrentamento dos fatores sociais que interferem na saúde, especialmente no campo da saúde mental. Por meio do fortalecimento dos vínculos familiares e comunitários, a TCI estimula a participação em atividades coletivas, ajuda a reduzir o isolamento social, favorece a reinserção social e fortalece a capacidade das pessoas para lidar com os desafios do cotidiano, além de promover a construção de redes de apoio e relações interpessoais saudáveis.</p></div><h3 class="u2-chapter" id="u2-protocolo">Protocolo da TCI: o passo a passo</h3><div class="u2-prose"><p>Seis etapas conduzidas por terapeutas comunitários integrativos. Clique para ver os detalhes.</p></div>${timeline(PROTOCOL, 'Protocolo da TCI: o passo a passo', `<figure class="conteudo-figura u2-figure"><img src="./assets/images/unidades/unidade-02/figura1-roda-tci.png" alt="Roda de Terapia Comunitária Integrativa, com um grupo de pessoas de mãos dadas em círculo" width="1672" height="941" loading="lazy" decoding="async"><figcaption>Figura 1 - Exemplo de roda de Terapia Comunitária Integrativa na comunidade.<br>Fonte: ilustração original de Marina Figueiredo Barreto (2025), adaptada para fins editoriais.</figcaption></figure>`)}<aside class="pics-callout u2-callout u2-callout--attention" id="importante-tci"><img src="./assets/images/icones-de-conteudo/atencao-icon.png" alt="" width="1254" height="1254" aria-hidden="true" loading="lazy" decoding="async"><div class="u2-callout__copy">
        
          
          <p>Importante</p>
        
        <p>A TCI só deve ser coordenada por um profissional capacitado em curso de TCI reconhecido e credenciado pela Associação Brasileira de Terapia Comunitária (ABRATECOM).</p>
        <p>⬇ Baixar Guia Prático de Implantação da TCI</p>
      </div></aside><div class="u2-prose"><p>A TCI fundamenta-se em cinco pilares centrais: o pensamento sistêmico, a comunicação humana, a antropologia cultural, a pedagogia de Paulo Freire e a resiliência. Por meio do compartilhamento de vivências, saberes e histórias de vida, a TCI fortalece vínculos, estimula a autonomia das pessoas e transforma dificuldades em possibilidades, promovendo a resiliência individual e coletiva. Trata-se de uma tecnologia social que oferece apoio emocional, fortalece a autoestima e estimula a solidariedade e a cooperação entre os participantes, valorizando os recursos culturais como ferramentas para enfrentar situações de vulnerabilidade.</p>
<p>A TCI é considerada uma tecnologia leve e, para ser feita, precisa de um espaço acolhedor e confortável, com pelo menos dois terapeutas comunitários por grupo. Não há limite sobre a quantidade de participantes nas rodas, podendo reunir 10, 100 pessoas ou mais, em diversos contextos: escolas, igrejas, instituições, associações, presídios, ruas, parques e unidades de saúde.</p>
<p>Atualmente, a TCI está presente no Brasil e em diversos países do continente africano, das Américas e da Europa. No Peru, foi reconhecida pelo Centro Colaborador de Medicinas Tradicionais Integrativas e Complementares da Organização Mundial da Saúde (OMS) como ferramenta de fortalecimento do autocuidado e promoção da saúde mental mundial - reconhecimento pautado na relevância, sustentabilidade, replicabilidade e interculturalidade entre saberes promovidos pela TCI.</p></div><h3 class="u2-chapter" id="u2-participantes-tci">Quem pode participar das rodas de TCI</h3><div class="u2-prose"><p>As rodas de TCI podem ser ofertadas para a comunidade em geral, bem como para grupos específicos: crianças, jovens, adolescentes, mulheres, idosos, gestantes, famílias, pessoas com deficiência (PcD), povos originários, LGBTQIAPN+, afrodescendentes, povos tradicionais, povos indígenas, quilombolas, grupos existentes nas unidades de saúde (hipertensos, tabagismo, entre outros que o município eleja como prioridade). É importante que as regras da TCI sejam respeitadas: não julgar o outro, não dar conselhos, não dar sermões e falar sempre na primeira pessoa, por se tratar de um espaço coletivo/comunitário.</p></div><h3 class="u2-chapter" id="u2-beneficios-tci">Benefícios da TCI</h3><div class="u2-prose"><p>Ao se utilizar a TCI nas unidades de saúde, esta pode trazer os seguintes benefícios: promover o desenvolvimento da autoconsciência, impulsionando a pessoa a perceber seu lugar no mundo e ampliando o senso de solidariedade na busca de soluções para questões sociocomunitárias; criar oportunidades para as pessoas se conectarem, compartilharem experiências e construírem vínculos significativos; favorecer o autocuidado, a promoção da saúde e o alívio do sofrimento, além de ser coadjuvante no tratamento convencional dos transtornos mentais leves e moderados; reduzir a violência e a criminalidade; fortalecer os laços sociais saudáveis e promover a mediação de conflitos e a cultura para a paz; e minimizar o estigma e a discriminação, promovendo empatia e respeito às diferenças.</p></div><h3 class="u2-chapter" id="u2-atuacao-tci">Como o ACS e o ACE podem atuar na TCI</h3><div class="u2-prose"><p>Os ACS e ACE podem colaborar nas rodas de TCI, pois reúnem características similares aos pré-requisitos exigidos para quem deseja realizar capacitação em TCI - como gostar de trabalhar em equipe, ter conhecimento sobre a rede de apoio na comunidade e estar engajado em trabalhos comunitários. Os agentes têm papel central na realização das rodas de TCI nos espaços de saúde, pois já possuem vínculo direto com as famílias, podendo atuar em atividades como:</p></div>${communityActions()}<div class="u2-prose"><p>O trabalho dos ACS e ACE é integrado ao das equipes de saúde da família na APS. Acredita-se que essa integração contribua para a realização da TCI, uma vez que as demandas que surgem nas rodas podem ser compartilhadas com toda a equipe, fortalecendo o cuidado territorial. Caso os agentes recebam formação em TCI, estão habilitados a registrar rodas de TCI nos sistemas de informação do SUS.</p></div><div class="u2-prose"><p>A integração de práticas como a TCI ao sistema de saúde, especialmente ao SUS, representa uma oportunidade concreta de transformação do modelo de cuidado, com foco na escuta, vínculo, equidade e participação social. Logo, a TCI não só contribui para a saúde mental e emocional dos indivíduos, mas também para o fortalecimento do controle social, ao engajar a comunidade na construção e no monitoramento das políticas públicas de saúde.</p></div><aside class="pics-callout u2-callout u2-callout--reflection"><img src="./assets/images/icones-de-conteudo/dialogando-com-pratica-icon.png" alt="" width="1254" height="1254" aria-hidden="true" loading="lazy" decoding="async"><div class="u2-callout__copy">
        
          
          <p>Reflita</p>
        
        <p>Durante uma visita domiciliar, o agente de saúde percebe que o morador idoso está solitário e triste. Você acha que este morador poderia ser candidato a participar de uma roda de TCI na unidade de saúde ou na comunidade? O que o profissional de saúde poderia fazer por este morador?</p>
        <p>Durante ações de prevenção da dengue na comunidade local, o agente de saúde identifica resistência e conflitos em uma das abordagens realizadas em domicílio.</p>
        <p>O agente de saúde poderia sugerir aos moradores a participação em uma roda de TCI? Explique e reflita sobre sua resposta.</p>
      </div></aside></div>`,
        },
        {
            title: "Cuidar da Saúde no Território: Saberes que se Encontram",
            className: "pagina-territorio-unidade-2 pagina-flipbook-interativo",
            html: `<div class="u2-lesson" id="aula4"><header class="flipbook-introducao"><p class="flipbook-introducao-etiqueta">Conteúdo complementar · Aula 4</p><h2 id="u2-territorio-titulo" class="flipbook-introducao-titulo">Cuidar da Saúde no Território: Saberes que se Encontram</h2><p class="flipbook-introducao-descricao">Nesta aula, você vai acompanhar, por meio de uma história em quadrinhos, como as Práticas Integrativas e Complementares em Saúde trabalhadas nesta unidade - plantas medicinais e fitoterapia, práticas corporais da Medicina Tradicional Chinesa e Terapia Comunitária Integrativa -, se encontram no cotidiano de uma comunidade.</p>
<p class="flipbook-introducao-descricao">A história se passa na Comunidade Santa Maria e acompanha Alex (ACS) e Antônio (ACE) em suas visitas ao território, Joana, guardiã de saberes populares sobre plantas medicinais, Ravi, facilitador de práticas corporais da MTC, Conceição, facilitadora de rodas de Terapia Comunitária Integrativa, e Luna, moradora que vivencia o estresse do cotidiano - mostrando como o diálogo entre saberes populares e científicos, aliado à escuta e ao acolhimento, fortalece o cuidado em saúde no território.</p></header><pics-flipbook src="./assets/flipbook/pdf/HQ_page-0001.pdf" title="O que são Práticas Integrativas e Complementares em Saúde (PICS)"></pics-flipbook><aside class="pics-callout u2-callout"><img src="./assets/images/icones-de-conteudo/atencao-icon.png" width="1254" height="1254" alt="" aria-hidden="true"><div class="u2-callout__copy"><p>Mensagem-chave para ACS e ACE</p><p>As PICS fazem parte do SUS</p><p>O papel do ACS/ACE é orientar, acolher e encaminhar, respeitando os conhecimentos científicos, assim como os saberes populares das comunidades</p><p>Diversidade, escuta e vínculo fortalecem a promoção da saúde no território</p></div></aside><div class="u2-prose"><p>A história em quadrinhos que você acabou de acompanhar mostra, na prática, o que discutimos ao longo desta unidade: como as plantas medicinais, as práticas corporais da MTC e a Terapia Comunitária Integrativa se complementam e fortalecem o cuidado em saúde no território. Foi a partir da escuta de Joana que os cuidados com o uso seguro das plantas medicinais ganharam vida, foi com Ravi e o grupo reunido na praça que Luna encontrou alívio para o estresse do cotidiano, e foi na roda conduzida por Conceição que a comunidade pôde ser ouvida e fortalecer seus vínculos.</p>
<p>Vale destacar também o papel de Alex e Antônio como pontes entre os saberes populares e os cuidados em saúde - orientando, acolhendo e encaminhando, sempre respeitando a diversidade e os limites de cada pessoa, reforçando que as PICS devem ser oferecidas de forma segura, acessível e acolhedora para toda a comunidade.</p>
<p>Com isso, encerramos a Unidade 2. Agora é hora de colocar essas reflexões em prática: aproveite a leitura complementar para aprofundar o tema, participe do fórum "Dialogue com a Prática", compartilhando sua própria experiência com as PICS no território, e realize a avaliação da unidade para consolidar o que você aprendeu.</p></div><aside class="pics-callout u2-callout" id="aula4-aprofundar"><img src="./assets/images/icones-de-conteudo/saiba-mais-icon.png" alt="" width="1254" height="1254" aria-hidden="true" loading="lazy" decoding="async"><div class="u2-callout__copy">
      
        
        <p>Para aprofundar</p>
      
      <p>Quer ampliar sua compreensão sobre a inserção das Práticas Integrativas e Complementares no Sistema Único de Saúde? A Política Nacional de Práticas Integrativas e Complementares no SUS (PNPIC) apresenta princípios, diretrizes e responsabilidades para a oferta dessas práticas na rede pública de saúde, contribuindo para compreender como diferentes formas de cuidado passaram a integrar as políticas do SUS.</p>
      <p>Durante a leitura, observe especialmente como a PNPIC articula promoção da saúde, cuidado integral, participação social e ampliação das possibilidades terapêuticas. Acesse a Política Nacional de Práticas Integrativas e Complementares no SUS – 2ª ed. (2015).</p>
      <div class="u2-summary-downloads" role="group" aria-label="Material complementar para baixar">
        <a class="u2-summary-download" href="./assets/documents/unidade-2/pnpic-2ed-2015.pdf" download="pnpic-2ed-2015.pdf">
          <span class="u2-summary-download__icon" aria-hidden="true">⬇</span>
          <span class="u2-summary-download__copy">
            <span class="u2-summary-download__title">Baixar PDF - PNPIC (2ª ed., 2015)</span>
            <span class="u2-summary-download__format">PDF</span>
          </span>
        </a>
      </div>
    </div></aside></div>`,
        },
        {
            title: "Dialogando com a Prática",
            className: "pagina-forum-unidade-2",
            html: `<section class="formulario-atividade" aria-labelledby="u2-forum-titulo" aria-describedby="u2-forum-descricao">
                <div class="formulario-atividade-card">
                    <div class="formulario-atividade-conteudo">
                        <span class="formulario-atividade-tag">Fórum</span>

                        <h2 id="u2-forum-titulo" class="formulario-atividade-titulo">Dialogando com a Prática</h2>

                        <p class="formulario-atividade-descricao">Tema: Práticas integradas à atuação dos ACS e ACE – Parte I</p>

                        <p id="u2-forum-descricao" class="formulario-atividade-descricao">Olá! Caro cursista! Agora que você conheceu um pouco mais sobre plantas medicinais e fitoterapia, algumas práticas corporais da Medicina Tradicional Chinesa (MTC), como Lian Gong em 18 Terapias, Tai Chi e Qi Gong, e a Terapia Comunitária Integrativa (TCI), vamos refletir sobre essas práticas?</p>

                        <p class="formulario-atividade-descricao"><strong>"Algumas dessas PICS são ofertadas na sua unidade básica de saúde? Caso seja, comente aqui no fórum como se dá esta oferta."</strong></p>

                        <p class="formulario-atividade-descricao">Registre suas observações no fórum, aproveite para conhecer a realidade dos participantes do módulo e converse com eles sobre a temática.</p>

                        <a class="formulario-atividade-botao" href="https://docenciaimpar.com.br/mod/forum/view.php?id=7" data-config-link="unitTwoForumUrl" data-config-fallback="forumUrl" aria-label="Acessar o fórum Dialogando com a Prática da Unidade 2">
                            Acessar fórum
                            <span aria-hidden="true">→</span>
                        </a>
                    </div>

                    <div class="formulario-atividade-imagem">
                        <img loading="lazy" decoding="async" src="./assets/images/unidades/boas-vindas/formulario.webp" width="1672" height="941"
                            alt="Agentes comunitários de saúde dialogando com moradores durante uma visita no território.">
                    </div>
                </div>
            </section>`,
        },
        {
            title: "Referências",
            className: "pagina-referencias-unidade-2",
            html: `<div class="u2-lesson"><header class="u2-heading"><p class="pics-section-kicker">Unidade 2</p><h2 id="u2-referencias-titulo">Referências</h2></header><ol class="u2-bibliography"><li>AGUIAR, Paulo Henrique Dantas de; SANTOS, Daphiny Rhaiany Viana; MORAES, Danielle Ferreira; SILVA, Clara Isabella Souza Bezerra da; MORAES, Keyse Karina Martins; SANTOS, Gisele Duarte Santos dos; SANTANA, Mary Elizabeth de; CALDAS, Samantha Pereira. Educação em saúde e segurança do paciente: orientações para o uso adequado de plantas medicinais e fitoterápicos no contexto amazônico. <em>Contribuciones a las Ciencias Sociales</em>, São José dos Pinhais, v. 18, n. 4, p. 1–16, 2025.</li><li>ALMEIDA, Mara Zélia de. <em>Plantas medicinais</em>. 4. ed. Salvador: EDUFBA, 2016.</li><li>BOTELHO, Maristela; LEE, Maria Lucia. <em>Lian Gong em 18 terapias: forjando um corpo saudável – ginástica chinesa do Dr. Zhuang Yuan Ming</em>. Associação Brasileira de Lian Gong em 18 Terapias, 2017.</li><li>BRASIL. Ministério da Saúde. Secretaria-Executiva. Secretaria de Atenção à Saúde. <em>Glossário temático: práticas integrativas e complementares em saúde</em>. Brasília: Ministério da Saúde, 2018.</li><li>CORDEIRO, Paulo Roberto. Tai Chi Chuan. In: I Seminário Mosaico Ambiental: Olhares sobre o Ambiente. [Anais].</li><li>KIT, Wong Kiew. <em>Chi Kung (Qigong): para a saúde e a vitalidade</em>. São Paulo: Pensamento, 2004.</li><li>SILVA, Milene Zanoni da et al. (org.). <em>Guia prático de implantação da Terapia Comunitária Integrativa na Atenção Primária à Saúde: construindo pontes e integrando saberes</em>. Fortaleza: ABRATECOM, 2025.</li><li>SPLENDOR, M. A. C.; ALENCAR, B. N. de; SANTOS, L. D. dos; CRUZ, B. M. dos S. Fitoterápicos e plantas medicinais: segurança e implicações da automedicação. <em>Revista Saúde em Foco</em>, n. 14, p. 626–637, 2022.</li></ol></div>`,
        },
        {
            title: "Biblioteca / Mapa de Referências",
            className: "pagina-biblioteca-unidade-2",
            html: `<div class="u2-lesson"><header class="u2-heading"><p class="pics-section-kicker">Biblioteca da Unidade</p><div class="u2-heading__title" id="u2-biblioteca-titulo" role="heading" aria-level="2"><img src="./assets/images/icones-de-conteudo/material-complementar-icon-maior.png" width="2051" height="767" alt="Mapa de Referências - Práticas Integrativas e Complementares em Saúde"></div></header><div class="u2-prose"><p>Organização temática do material de apoio da Unidade - PICS no SUS</p>
<p>Este mapa organiza os materiais complementares da unidade em dois grupos - marcos legais e normativos e materiais de apoio e consulta - indicando, para cada arquivo, o conteúdo principal, um resumo e o trecho da unidade a que se relaciona. Clique em "Baixar PDF" para fazer o download direto do documento.</p></div><ul class="pics-reading-route"><li>8 documentos</li><li>2 categorias</li><li>Unidade 2 · Curso PICS</li></ul>${referenceLibrary()}</div>`,
        },
    ],
};
