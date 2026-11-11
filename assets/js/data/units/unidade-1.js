import {slideDownload} from '../../components/slide-download.js';
import {slideIllustration} from '../../components/slide-illustrations.js';

export const unitOne = {
    slug: 'unidade-1',
    eyebrow: 'Unidade 1',
    title: 'Introdução às PICS no SUS: princípios e bases legais',
    bannerTitle: 'Unidade 1',
    bannerSubtitle: 'Introdução às PICS no SUS: princípios e bases legais',
    menuTitle: 'Conteúdo da Unidade 1',
    pages: [
        {
            title: 'O que são as Práticas Integrativas e Complementares em Saúde (PICS)',
            className: 'pagina-o-que-sao-as-pics',
            html: `<section class="conteudo-texto-imagem-flex unidade-1-introducao" aria-labelledby="unidade-1-pagina-1-titulo" aria-describedby="unidade-1-pagina-1-descricao">
                <div class="conteudo-texto-imagem-flex-card">
                    <div class="conteudo-texto-imagem-flex-conteudo">
                        <p class="pics-section-kicker"><span>01</span> Comece por aqui</p>
                        <h2 id="unidade-1-pagina-1-titulo" class="conteudo-texto-imagem-flex-titulo">O que são as Práticas Integrativas e Complementares em Saúde (PICS)</h2>

                        <p id="unidade-1-pagina-1-descricao" class="conteudo-texto-imagem-flex-descricao">
                            Nesta primeira aula, você conhecerá as Práticas Integrativas e Complementares em Saúde (PICS) por meio de uma história em quadrinhos que retrata situações do cotidiano de uma Unidade Básica de Saúde (UBS). Ao acompanhar os diálogos entre profissionais da saúde e usuários do SUS, será possível compreender como essas práticas contribuem para o cuidado integral, valorizam os saberes tradicionais e fortalecem a promoção da saúde nos territórios.
                        </p>

                        <ul class="pics-reading-route" aria-label="Percurso desta aula">
                            <li>Reconhecer</li>
                            <li>Observar</li>
                            <li>Relacionar ao território</li>
                        </ul>
                    </div>

                    <figure class="conteudo-texto-imagem-flex-imagem conteudo-figura unidade-1-figura unidade-1-figura--retrato" aria-labelledby="figura-1-unidade-1-titulo" aria-describedby="figura-1-unidade-1-subtitulo">
                        <p id="figura-1-unidade-1-titulo" class="conteudo-figura-titulo">
                            Figura 1 – Momento coletivo de relaxamento
                        </p>

                        <img loading="lazy" decoding="async" src="./assets/images/unidades/unidade-01/figura-01-unidade-01.webp" width="3024" height="4032" alt="Pessoas repousam sobre colchonetes enquanto uma facilitadora permanece sentada à frente do grupo.">

                        <figcaption id="figura-1-unidade-1-subtitulo" class="conteudo-figura-subtitulo">
                            Fonte: Imagem Paulo R S Rocha
                        </figcaption>
                    </figure>
                </div>
            </section>

            <section class="pics-story" aria-label="Percurso introdutório sobre as PICS">
                <article class="pics-story__chapter">
                    <div class="pics-story__copy">
                        <p class="pics-story__index">01 · Diversidade no cuidado</p>
                        <p>Ao longo da narrativa, você conhecerá personagens com diferentes histórias, culturas e experiências de vida, mostrando que as PICS acolhem a diversidade e ampliam as possibilidades de cuidado. A história apresenta práticas como fitoterapia, meditação, Yoga, Terapia Comunitária Integrativa, automassagem e práticas corporais da Medicina Tradicional Chinesa, evidenciando como podem ser integradas à atuação dos Agentes Comunitários de Saúde (ACS) e dos Agentes de Combate às Endemias (ACE).</p>
                    </div>

                    <figure class="conteudo-figura unidade-1-figura" aria-labelledby="figura-2-unidade-1-titulo" aria-describedby="figura-2-unidade-1-subtitulo">
                        <p id="figura-2-unidade-1-titulo" class="conteudo-figura-titulo">Figura 2 – Atendimento individual com aplicação tópica</p>
                        <img loading="lazy" decoding="async" src="./assets/images/unidades/unidade-01/figura-02-unidade-01.webp" width="2896" height="2039" alt="Profissional aplica com uma espátula material de aspecto argiloso sobre as costas de uma pessoa deitada.">
                        <figcaption id="figura-2-unidade-1-subtitulo" class="conteudo-figura-subtitulo">Fonte: Imagem Paulo R S Rocha</figcaption>
                    </figure>
                </article>

                <article class="pics-story__chapter pics-story__chapter--reverse">
                    <div class="pics-story__copy">
                        <p class="pics-story__index">02 · Cuidado no território</p>
                        <p>Durante a leitura, observe como o diálogo entre profissionais, comunidade e saberes populares fortalece os vínculos, incentiva o autocuidado e contribui para uma atenção mais humanizada. Reflita também sobre o papel dos ACS e ACE na orientação da população, na valorização das práticas culturais locais e na construção de estratégias de promoção da saúde que respeitem as necessidades de cada território.</p>
                    </div>

                    <figure class="conteudo-figura unidade-1-figura" aria-labelledby="figura-3-unidade-1-titulo" aria-describedby="figura-3-unidade-1-subtitulo">
                        <p id="figura-3-unidade-1-titulo" class="conteudo-figura-titulo">Figura 3 – Encontro entre equipe de saúde e comunidade</p>
                        <img loading="lazy" decoding="async" src="./assets/images/unidades/unidade-01/figura-03-unidade-01.webp" width="1672" height="941" alt="Profissionais da saúde e integrantes da comunidade conversam em roda ao redor de uma mesa com plantas e materiais de cuidado.">
                        <figcaption id="figura-3-unidade-1-subtitulo" class="conteudo-figura-subtitulo">Imagem gerada por IA - ChatGPT 6.1 Terra</figcaption>
                    </figure>
                </article>

                <div class="pics-story__closing">
                    <p>Ao concluir esta aula, você terá uma visão inicial sobre o que são as PICS, sua importância para o Sistema Único de Saúde e como elas podem ampliar as ações desenvolvidas na Atenção Primária, preparando o caminho para os próximos conteúdos do módulo.</p>

                    <aside class="pics-callout pics-callout--saiba-mais" aria-labelledby="unidade-1-pagina-1-saiba-mais">
                        <img src="./assets/images/icones-de-conteudo/saiba-mais-icon.png" width="1254" height="1254" alt="" aria-hidden="true">
                        <div>
                            <p class="pics-callout__label" id="unidade-1-pagina-1-saiba-mais">Saiba mais</p>
                            <p>Ao ler a história em quadrinhos na próxima página, observe três pistas: quem participa do cuidado, quais saberes são mobilizados e como a comunidade aparece nas decisões.</p>
                        </div>
                    </aside>
                </div>
            </section>`,
        },
        {
            title: 'O que são Práticas Integrativas e Complementares em Saúde (PICS)',
            className: 'pagina-flipbook-interativo',
            html: `<section class="unidade-1-flipbook" aria-labelledby="unidade-1-pagina-2-titulo">
                <header class="flipbook-introducao">
                    <p class="flipbook-introducao-etiqueta">Conteúdo complementar</p>

                    <h2 id="unidade-1-pagina-2-titulo" class="flipbook-introducao-titulo">O que são Práticas Integrativas e Complementares em Saúde (PICS)</h2>

                    <p class="flipbook-introducao-descricao">
                        Explore o material abaixo para aprofundar sua compreensão sobre as Práticas Integrativas e Complementares em Saúde (PICS). Você pode folhear pelas bordas das páginas, usar os controles de navegação, ampliar trechos, abrir as miniaturas e entrar em tela cheia.
                    </p>
                </header>

                <pics-flipbook
                    src="./assets/flipbook/pdf/HQ_page-0001.pdf"
                    title="O que são Práticas Integrativas e Complementares em Saúde (PICS)">
                </pics-flipbook>

                <aside class="flipbook-reflexao" aria-label="Para refletir">
                    <p><strong>Para refletir:</strong> durante a leitura, identifique quais práticas de cuidado são apresentadas e como elas podem contribuir para a promoção da saúde, o autocuidado e o cuidado integral.</p>
                </aside>
            </section>`,
        },
        {
            title: 'Abordagens de cuidado integral focadas na pessoa e seus aspectos biopsicossociais',
            className: 'pagina-video-interativo',
            html: `<section class="pics-video" data-pics-video aria-labelledby="unidade-1-pagina-3-titulo">
                <header class="pics-video__intro">
                    <div class="pics-video__eyebrow" aria-hidden="true">
                        <img class="pics-video__eyebrow-icon" src="./assets/images/icones-de-conteudo/video-icon.png" width="1254" height="1254" alt="">
                        <span class="pics-video__eyebrow-line"></span>
                        <span class="pics-video__eyebrow-text">CONTEÚDO EM VÍDEO</span>
                    </div>

                    <h2 class="pics-video__title" id="unidade-1-pagina-3-titulo">
                        Abordagens de cuidado integral focadas na pessoa e seus aspectos biopsicossociais
                    </h2>

                    <p class="pics-video__description">
                        Assista ao vídeo a seguir para aprofundar os conceitos apresentados nesta unidade
                        e observar como as práticas integrativas podem ser incorporadas ao cuidado de forma
                        acolhedora, segura e centrada nas pessoas.
                    </p>
                </header>

                <div class="pics-video__stage">
                    <div class="pics-video__frame" data-video-id="M7lc1UVf-VE">
                        <span class="pics-video__offset-frame pics-video__offset-frame--gold" aria-hidden="true"></span>
                        <span class="pics-video__offset-frame pics-video__offset-frame--green" aria-hidden="true"></span>

                        <div class="pics-video__media-shell">
                            <div class="pics-video__media" data-video-mount>
                                <iframe
                                    src="https://www.youtube-nocookie.com/embed/M7lc1UVf-VE?rel=0"
                                    title="Vídeo de exemplo do YouTube"
                                    loading="lazy"
                                    referrerpolicy="strict-origin-when-cross-origin"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                    allowfullscreen>
                                </iframe>
                            </div>
                        </div>

                    </div>

                    <div class="pics-video__caption">
                        <span class="pics-video__caption-marker" aria-hidden="true"></span>
                        <span>Material audiovisual da unidade</span>
                    </div>
                </div>
            </section>`,
        },
        {
            title: 'Histórico das PICS no Sistema Único de Saúde (SUS)',
            className: 'pagina-historico-pics',
            html: `<section class="conteudo-texto-imagem-flex pagina-historico-pics__introducao" aria-labelledby="unidade-1-pagina-4-titulo" aria-describedby="unidade-1-pagina-4-descricao">
                <div class="conteudo-texto-imagem-flex-card">
                    <div class="conteudo-texto-imagem-flex-conteudo">
                        <h2 id="unidade-1-pagina-4-titulo" class="conteudo-texto-imagem-flex-titulo">Histórico das PICS no Sistema Único de Saúde (SUS)</h2>

                        <p id="unidade-1-pagina-4-descricao" class="conteudo-texto-imagem-flex-descricao">
                            Caro cursista, nesta unidade apresentaremos a história das Práticas Integrativas e Complementares em Saúde (PICS) de forma cronológica.
                        </p>
                    </div>

                </div>
            </section>

            <section class="conteudo-texto-corrido pagina-historico-pics__texto" aria-labelledby="unidade-1-pagina-4-como-surgiram-titulo">
                <p>
                    A adoção das Práticas Integrativas e Complementares em Saúde (PICS) no Brasil segue uma tendência mundial de valorização das medicinas tradicionais complementares e integrativas (MTCI), incentivadas pela OMS desde os anos 1970. No país, o tema ganhou força a partir da década de 1980 e foi institucionalizado em 2006 com a criação da Política Nacional de Práticas Integrativas e Complementares (PNPIC), que incorporou diversas terapias ao SUS. A partir de 2017, houve uma grande expansão das modalidades reconhecidas, consolidando um avanço significativo na área. Hoje, as PICS estão presentes em 84% dos municípios brasileiros, com destaque para os diferentes recursos terapêuticos que compõem a Medicina Tradicional Chinesa, como por exemplo acupuntura, auriculoterapia, práticas corporais e mentais da MTC (tai chi, lian gong, etc), e são consideradas pela OMS e pelo SUS como importantes para a promoção da saúde, prevenção de doenças e fortalecimento da atenção primária.
                </p>

                <h2 id="unidade-1-pagina-4-como-surgiram-titulo">Como surgiram as PICS</h2>

                <p>
                    A utilização das Práticas Integrativas e Complementares em Saúde (PICS) no Brasil acompanha o movimento mundial de valorização das Medicinas Tradicionais Complementares e Integrativas (MTCI), impulsionado pela Organização Mundial da Saúde (OMS) desde a década de 1970, especialmente após a Declaração de Alma-Ata (1978), que defendeu a atenção primária à saúde e o respeito às práticas culturais locais.
                </p>

                <p>
                    No Brasil, os debates sobre o tema começaram no final dos anos 1970 e se consolidaram na 8ª Conferência Nacional de Saúde (1986), que recomendou a introdução de práticas alternativas nos serviços públicos. Contudo, a verdadeira institucionalização das PICS ocorreu somente em 2006, com a criação da Política Nacional de Práticas Integrativas e Complementares (PNPIC), por meio da Portaria nº 971/2006 do Ministério da Saúde. Essa política marcou o início da oferta regular de práticas como acupuntura/medicina tradicional chinesa, homeopatia, fitoterapia e termalismo social no Sistema Único de Saúde (SUS).
                </p>

                <p>
                    A PNPIC foi um marco para o reconhecimento oficial das PICS como tecnologias de cuidado de baixo custo, resolutivas e voltadas à integralidade do cuidado, buscando promover saúde, prevenir doenças e ampliar o acesso da população a terapias complementares.
                </p>

                <p>
                    Entre 2017 e 2018, houve ampliação significativa do número de práticas reconhecidas, passando de 5 para 29 modalidades no SUS, incluindo yoga, reiki, meditação, aromaterapia, constelação familiar, osteopatia, musicoterapia, entre outras. Essa expansão, apesar de significar avanços, ocorreu em meio a controvérsias políticas e desafios estruturais, como falta de financiamento, carência de profissionais qualificados e ausência de regulamentação formativa.
                </p>

                <p>
                    Atualmente, as PICS estão presentes em mais de 4.300 municípios brasileiros (78% do total), com destaque para a Medicina Tradicional Chinesa (MTC), que abrange práticas como acupuntura, auriculoterapia, moxabustão, tai chi chuan e fitoterapia chinesa. A MTC representa uma das principais bases teóricas e práticas da PNPIC, contribuindo para a visão holística e integradora da saúde.
                </p>

                <p>
                    A OMS (2014–2023) também reforça a importância da integração dessas práticas nos sistemas nacionais de saúde, reconhecendo seu impacto positivo na qualidade de vida e na redução de custos assistenciais. No Brasil, as PICS vêm sendo consolidadas como parte essencial da atenção primária e da efetivação do princípio da integralidade e universalidade do SUS.
                </p>
            </section>

            <aside class="pics-keyfacts" aria-labelledby="unidade-1-pagina-4-destaques-titulo">
                <header class="pics-keyfacts__heading">
                    <img src="./assets/images/icones-de-conteudo/lupa-mais-verde.png" width="1254" height="1254" alt="" aria-hidden="true">
                    <div>
                        <p>Destaque</p>
                        <h2 id="unidade-1-pagina-4-destaques-titulo">Três marcos para guardar</h2>
                    </div>
                </header>
                <div class="pics-keyfacts__grid">
                    <article><strong>2006</strong><span>instituição da PNPIC no SUS</span></article>
                    <article><strong>29</strong><span>práticas reconhecidas após a ampliação de 2018</span></article>
                    <article><strong>84%</strong><span>dos municípios com presença de PICS no período citado</span></article>
                </div>
            </aside>

            <aside class="pics-glossary" aria-labelledby="unidade-1-pagina-4-glossario-titulo">
                <header class="pics-glossary__heading">
                    <img src="./assets/images/icones-de-conteudo/glossario-icon-verde.png" width="1254" height="1254" alt="" aria-hidden="true">
                    <div><p>Glossário</p><h2 id="unidade-1-pagina-4-glossario-titulo">Siglas que acompanham esta unidade</h2></div>
                </header>
                <div class="pics-glossary__terms">
                    <details><summary>PNPIC</summary><p>Política Nacional de Práticas Integrativas e Complementares no SUS.</p></details>
                    <details><summary>MTC</summary><p>Medicina Tradicional Chinesa, uma das bases teóricas e práticas da política.</p></details>
                    <details><summary>APS</summary><p>Atenção Primária à Saúde, porta preferencial de entrada do SUS.</p></details>
                    <details><summary>ACS e ACE</summary><p>Agentes Comunitários de Saúde e Agentes de Combate às Endemias.</p></details>
                </div>
            </aside>

            <section class="pagina-historico-pics__linha-do-tempo" aria-labelledby="unidade-1-pagina-4-linha-do-tempo-titulo">
                <h2 id="unidade-1-pagina-4-linha-do-tempo-titulo">Linha do Tempo – Evolução das PICS no Brasil</h2>
                <p id="unidade-1-pagina-4-linha-do-tempo-descricao" class="sr-only">Período / Marco. Evento / Política. Principais Avanços.</p>

                <pics-horizontal-timeline aria-labelledby="unidade-1-pagina-4-linha-do-tempo-titulo" aria-describedby="unidade-1-pagina-4-linha-do-tempo-descricao">
                    <ol class="pics-horizontal-timeline__events">
                        <li data-timeline-event data-label="1978">
                            <article>
                                <time datetime="1978">1978</time>
                                <h3>Declaração de Alma-Ata (OMS)</h3>
                                <p>Incentiva a valorização das medicinas tradicionais e o respeito às práticas culturais locais na atenção primária à saúde.</p>
                            </article>
                        </li>

                        <li data-timeline-event data-label="1970–1980">
                            <article>
                                <time>Final da década de 1970 – 1980</time>
                                <h3>Início dos debates no Brasil</h3>
                                <p>Primeiras discussões sobre terapias alternativas e complementares nos serviços públicos de saúde.</p>
                            </article>
                        </li>

                        <li data-timeline-event data-label="1986">
                            <article>
                                <time datetime="1986">1986</time>
                                <h3>8ª Conferência Nacional de Saúde (CNS)</h3>
                                <p>Delibera pela introdução de <em>práticas alternativas de assistência à saúde</em> no sistema público — marco político inicial.</p>
                            </article>
                        </li>

                        <li data-timeline-event data-label="1988">
                            <article>
                                <time datetime="1988">1988</time>
                                <h3>Resolução CIPLAN nº 5</h3>
                                <p>Regulamenta o uso da <strong>acupuntura</strong> nos serviços públicos, reconhecendo a <strong>Medicina Tradicional Chinesa (MTC)</strong> como prática terapêutica.</p>
                            </article>
                        </li>

                        <li data-timeline-event data-label="1990–2000">
                            <article>
                                <time>1990–2000</time>
                                <h3>Pesquisas e grupos sobre “racionalidades médicas”</h3>
                                <p>Consolidação teórica das diferentes racionalidades em saúde (biomédica, tradicional, integrativa etc.).</p>
                            </article>
                        </li>

                        <li data-timeline-event data-label="2006">
                            <article>
                                <time datetime="2006">2006</time>
                                <h3>Criação da PNPIC – Portaria nº 971/2006 (Ministério da Saúde)</h3>
                                <p>Institucionaliza as PICS no <strong>SUS</strong>, incluindo oficialmente: <strong>acupuntura/MTC, homeopatia, fitoterapia, termalismo e medicina antroposófica</strong>.</p>
                            </article>
                        </li>

                        <li data-timeline-event data-label="2017">
                            <article>
                                <time datetime="2017">2017</time>
                                <h3>Portaria nº 849/2017</h3>
                                <p>Ampliação para <strong>19 práticas</strong>, incorporando <strong>reiki, yoga, meditação, arteterapia, biodança, naturopatia, entre outras</strong>.</p>
                            </article>
                        </li>

                        <li data-timeline-event data-label="2018">
                            <article>
                                <time datetime="2018">2018</time>
                                <h3>Portaria nº 702/2018</h3>
                                <p>Nova ampliação para <strong>29 práticas</strong>, incluindo <strong>aromaterapia, constelação familiar, cromoterapia, ozonioterapia, bioenergética, terapia floral</strong>, etc.</p>
                            </article>
                        </li>

                        <li data-timeline-event data-label="2020–2024">
                            <article>
                                <time>2020–2024</time>
                                <h3>Expansão e consolidação</h3>
                                <p>PICS presentes em <strong>84% dos municípios brasileiros</strong> e <strong>100% das capitais</strong>. A MTC destaca-se como principal referência técnica e científica entre as práticas.</p>
                            </article>
                        </li>
                    </ol>
                </pics-horizontal-timeline>
            </section>

            <section class="lista-ordenada-estilizada-1-wrapper pagina-historico-pics__avancos" aria-labelledby="unidade-1-pagina-4-avancos-titulo">
                <div class="lista-ordenada-estilizada-1-card">
                    <h2 id="unidade-1-pagina-4-avancos-titulo">Principais Características e Avanços das PICS</h2>

                    <ol class="lista-ordenada-estilizada-1">
                        <li>Estimulam mecanismos naturais de prevenção de agravos, promoção e recuperação da saúde por meio de tecnologias eficazes e seguras;</li>
                        <li>Promovem o fortalecimento do vínculo terapêutico e a integração do ser humano com o meio ambiente e a sociedade;</li>
                        <li>Baixo custo e alta resolutividade, com foco na promoção, prevenção e autocuidado.</li>
                        <li>Humanização do cuidado: escuta ativa, vínculo terapêutico e valorização da pessoa em sua totalidade.</li>
                        <li>Fortalecimento da Atenção Primária à Saúde (APS) e dos princípios do SUS: universalidade, integralidade e equidade.</li>
                        <li>Desafios persistentes: falta de financiamento estável, capacitação insuficiente de profissionais e ausência de regulamentação formativa homogênea.</li>
                    </ol>
                </div>
            </section>

            <section class="pagina-historico-pics__card pagina-historico-pics__card--resumo" aria-labelledby="unidade-1-pagina-4-resumo-titulo">
                <div class="pagina-historico-pics__card-icone" aria-hidden="true">
                    <svg viewBox="0 0 48 48" fill="none" focusable="false">
                        <path d="M14 8.5h17l7 7V39a2.5 2.5 0 0 1-2.5 2.5h-21A2.5 2.5 0 0 1 12 39V11a2.5 2.5 0 0 1 2-2.45Z" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"></path>
                        <path d="M30.5 9v7h7M18 23h14M18 29h14M18 35h9" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path>
                    </svg>
                </div>

                <div class="pagina-historico-pics__card-conteudo">
                    <h2 id="unidade-1-pagina-4-resumo-titulo">Resumo:</h2>

                    <p>
                        A utilização das PICS no Brasil reflete uma transição de um modelo biomédico centrado na doença para uma abordagem integral do cuidado, incorporando incorporando tecnologias leves de saúde por meio de diferentes recursos terapêuticos e abordagens de cuidado centradas na integralidade do indivíduo e em diálogo com os saberes tradicionais.
                    </p>

                    <p>
                        A criação da PNPIC (2006) foi o divisor de águas, e a Medicina Tradicional Chinesa representa o símbolo maior dessa integração, contribuindo para a efetivação do direito universal à saúde e o fortalecimento dos princípios do SUS.
                    </p>
                </div>
            </section>

            <section class="pagina-historico-pics__card pagina-historico-pics__card--reflexao" aria-labelledby="unidade-1-pagina-4-reflexao-titulo">
                <div class="pagina-historico-pics__card-icone" aria-hidden="true">
                    <svg viewBox="0 0 48 48" fill="none" focusable="false">
                        <path d="M35.9 31.25c3.22-2.82 5.1-6.7 5.1-10.88C41 12.16 33.39 5.5 24 5.5S7 12.16 7 20.37c0 8.22 7.61 14.88 17 14.88 1.8 0 3.53-.25 5.16-.73L38.5 42l-2.6-10.75Z" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"></path>
                        <path d="M19.2 17.25a5.04 5.04 0 0 1 9.54 2.26c0 3.36-3.66 3.77-4.57 6.18M24.16 30.2h.02" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"></path>
                    </svg>
                </div>

                <div class="pagina-historico-pics__card-conteudo">
                    <h2 id="unidade-1-pagina-4-reflexao-titulo">Perguntas para a sua Reflexão:</h2>

                    <ol class="pagina-historico-pics__perguntas">
                        <li>Como a criação da Política Nacional de Práticas Integrativas e Complementares no SUS (PNPIC), em 2006, contribuiu para a inclusão e expansão das PICS no Sistema Único de Saúde (SUS)?</li>
                        <li>De que forma a Medicina Tradicional Chinesa (MTC) se destaca dentro das PICS no Brasil e qual é sua contribuição para a abordagem holística defendida pelo SUS e pela OMS?</li>
                    </ol>
                </div>
            </section>

            <section class="pagina-historico-pics__referencias" aria-labelledby="unidade-1-pagina-4-referencias-titulo">
                <h2 id="unidade-1-pagina-4-referencias-titulo" data-section-rule="none">Referências:</h2>
                <p>FURTADO, José Henrique de Lacerda; QUEIROZ, Caio Ramon; FURTADO, Francisca Paula de Lacerda. A evolução das práticas integrativas e complementares no Brasil e o papel da Medicina Tradicional Chinesa. Revista Saúde e Desenvolvimento, Curitiba, v. 18, n. 28, p. 74-88, 2024.</p>
            </section>`,
        },
        {
            title: 'Importância das PICS para ampliar o cuidado em saúde',
            className: 'pagina-importancia-pics',
            html: `<section class="conteudo-texto-corrido" aria-labelledby="unidade-1-pagina-5-titulo">
                <header class="pics-essay-intro">
                    <h2 id="unidade-1-pagina-5-titulo">Importância das PICS para ampliar o cuidado em saúde</h2>

                    <div class="pics-essay-intro__body">
                        <p class="pics-essay-intro__lead">
                            As Práticas Integrativas e Complementares em Saúde (PICS) têm se destacado por ampliarem a visão sobre o cuidado, considerando o indivíduo de forma integral e humanizada. Na Atenção Primária à Saúde, fortalecem princípios da Política Nacional de Humanização, como acolhimento, autonomia e vínculo, ao oferecer práticas que vão além do modelo biomédico convencional.
                        </p>

                        <p class="pics-essay-intro__summary">
                            Práticas como fitoterapia, meditação e práticas corporais da medicina tradicional chinesa contribuem para a promoção da saúde, prevenção de doenças e estímulo ao autocuidado. Apesar de seu potencial, a implementação das PICS ainda é desigual e requer maior integração à formação profissional e à organização dos serviços. Mesmo assim, representam uma estratégia importante para qualificar o cuidado e fortalecer um modelo de saúde centrado na pessoa.
                        </p>
                    </div>
                </header>

                <h3>Ampliação do cuidado</h3>

                <p>
                    Agora que você conheceu a história das Práticas Integrativas e Complementares (PICS), vamos abordar o seu papel na ampliação do cuidado em saúde.
                </p>

                <p>
                    As PICS têm conquistado crescente relevância no cenário da saúde pública e da atenção integral ao indivíduo. Tal importância está diretamente atrelada à capacidade de ampliar o olhar sobre o processo saúde-doença e oportunizar aos usuários alternativas terapêuticas que valorizem e respeitem aspectos físicos, emocionais, sociais e espirituais, promovendo um cuidado mais humanizado e completo.
                </p>

                <p>
                    Nesse sentido, a utilização das PICS contribui significativamente para ampliar e humanizar o cuidado na Atenção Primária à Saúde (APS), uma vez que essas práticas fortalecem o acolhimento, a autonomia, a integralidade e o vínculo - dimensões fundamentais da Política Nacional de Humanização (PNH).
                </p>

                <p>
                    A incorporação de técnicas da fitoterapia, meditação, yoga, auto massagem, terapia comunitária integrativa e práticas corporais da medicina tradicional chinesa, entre outras, afirmam o papel das PICS contribuindo para que o cuidado não se restrinja ao tratamento de sintomas isolados, mas considerando o indivíduo na sua totalidade. Essa perspetiva amplia as possibilidades de prevenção, promoção da saúde e alívio do sofrimento, além de estimular a autonomia e o autocuidado, fortalecendo o vínculo entre profissionais e usuários.
                </p>

                <p>
                    Compreender que ao vincular as PICS aos princípios estruturantes do SUS, especialmente a PNH, pois essa abordagem reforça que a adoção das PICS não é acessória, mas tem potencial transformador sobre o modelo de cuidado, aproximando a prática clínica da escuta qualificada, do vínculo e da autonomia do usuário.
                </p>

                <p>
                    Quando as PICS são incorporadas à APS, ocorre uma ampliação do conceito de cuidado: a atenção volta-se não apenas aos sintomas, mas às dimensões psicossociais e culturais dos sujeitos. Essa ampliação reforça o caráter holístico e menos fragmentado da atenção, algo frequentemente ausente no modelo biomédico tradicional.
                </p>

                <p>
                    Na Atenção Primária à Saúde, em especial, as PICS ampliam a resolutividade das equipes, oferecendo recursos terapêuticos que podem reduzir o uso excessivo de medicamentos, melhorar a qualidade de vida e favorecer práticas de cuidado mais acessíveis e sustentáveis. Além disso, estimulam a participação ativa da comunidade e promovem bem-estar, contribuindo para a construção de ambientes de saúde mais acolhedores e inclusivos.
                </p>

                <p>
                    As PICS são potentes ferramentas para transformar o cuidado em saúde. Contudo, a efetivação dessas práticas ainda é heterogênea, frágil e pouco sistematizada. Não basta inserir as PICS na APS; é necessário transformá-las em práticas coerentes com os valores da humanização, integrando-as à formação profissional, à gestão pública e ao processo de trabalho das equipes, caso contrário corremos o risco de que as PICS reproduzam o mesmo modelo fragmentado que pretendem superar.
                </p>

                <p>
                    Portanto, a integração das PICS aos serviços de saúde representa uma estratégia potente para ampliar o cuidado, respeitar a diversidade de saberes e práticas e fortalecer um modelo de saúde centrado na pessoa, na prevenção e na promoção da qualidade de vida.
                </p>

                <h3 id="unidade-1-pagina-5-pontos-titulo">Principais pontos do texto:</h3>

                <p id="unidade-1-pagina-5-pontos-descricao">
                    O texto argumenta que a integração das PICS na APS é uma estratégia crucial para aprimorar o modelo de cuidado em saúde no Brasil:
                </p>

                <pics-pillar-stack
                    class="pillar-stack"
                    data-pillar-stack
                    role="list"
                    aria-labelledby="unidade-1-pagina-5-pontos-titulo"
                    aria-describedby="unidade-1-pagina-5-pontos-descricao"
                >
                    <article class="pillar-stack__card" data-stack-card role="listitem" style="--card-rotate: -0.45deg;">
                        <div class="pillar-stack__surface">
                            <div class="pillar-stack__topline">
                                <span class="pillar-stack__kicker">Ponto-chave</span>
                                <span class="pillar-stack__number" aria-hidden="true">01</span>
                            </div>

                            <div class="pillar-stack__icon" aria-hidden="true">
                                <svg viewBox="0 0 24 24" focusable="false">
                                    <path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6S2.5 12 2.5 12Z" />
                                    <circle cx="12" cy="12" r="2.7" />
                                </svg>
                            </div>

                            <h4 class="pillar-stack__title">Ampliação do Olhar e Cuidado Integral:</h4>
                            <p>as PICS promovem um olhar ampliado sobre o processo saúde-doença e oferecem alternativas que respeitam os aspectos físicos, emocionais, sociais e espirituais do indivíduo, tratando-o na sua totalidade.</p>
                        </div>
                    </article>

                    <article class="pillar-stack__card" data-stack-card role="listitem" style="--card-rotate: 0.38deg;">
                        <div class="pillar-stack__surface">
                            <div class="pillar-stack__topline">
                                <span class="pillar-stack__kicker">Ponto-chave</span>
                                <span class="pillar-stack__number" aria-hidden="true">02</span>
                            </div>

                            <div class="pillar-stack__icon" aria-hidden="true">
                                <svg viewBox="0 0 24 24" focusable="false">
                                    <path d="M12 20s-7-4.3-7-10a4 4 0 0 1 7-2.7A4 4 0 0 1 19 10c0 5.7-7 10-7 10Z" />
                                    <path d="M9.5 11.3 11 13l3.6-4" />
                                </svg>
                            </div>

                            <h4 class="pillar-stack__title">Afinidade com a Humanização (PNH):</h4>
                            <p>o uso das PICS contribui diretamente para a Política Nacional de Humanização (PNH), reforçando dimensões como o acolhimento, a autonomia, a integralidade e o vínculo terapêutico.</p>
                        </div>
                    </article>

                    <article class="pillar-stack__card" data-stack-card role="listitem" style="--card-rotate: -0.28deg;">
                        <div class="pillar-stack__surface">
                            <div class="pillar-stack__topline">
                                <span class="pillar-stack__kicker">Ponto-chave</span>
                                <span class="pillar-stack__number" aria-hidden="true">03</span>
                            </div>

                            <div class="pillar-stack__icon" aria-hidden="true">
                                <svg viewBox="0 0 24 24" focusable="false">
                                    <path d="M5 7h10M12 4l3 3-3 3" />
                                    <path d="M19 17H9m3 3-3-3 3-3" />
                                </svg>
                            </div>

                            <h4 class="pillar-stack__title">Caráter Contra-Hegemônico:</h4>
                            <p>as PICS reforçam o caráter holístico e menos fragmentado da atenção, opondo-se à lógica biomédica tradicional ou convencional.</p>
                        </div>
                    </article>

                    <article class="pillar-stack__card" data-stack-card role="listitem" style="--card-rotate: 0.32deg;">
                        <div class="pillar-stack__surface">
                            <div class="pillar-stack__topline">
                                <span class="pillar-stack__kicker">Ponto-chave</span>
                                <span class="pillar-stack__number" aria-hidden="true">04</span>
                            </div>

                            <div class="pillar-stack__icon" aria-hidden="true">
                                <svg viewBox="0 0 24 24" focusable="false">
                                    <path d="M19 4C11 4 6 8.2 6 14c0 3.3 2.2 5.7 5.6 5.7C18 19.7 20 11 19 4Z" />
                                    <path d="M5 20c2.7-5.1 6.6-8.8 11.4-11" />
                                </svg>
                            </div>

                            <h4 class="pillar-stack__title">Aumento da Resolutividade e Sustentabilidade:</h4>
                            <p>na APS, as PICS:</p>
                            <ul>
                                <li>Reduzem o uso excessivo de medicamentos (medicalização).</li>
                                <li>Melhoram a qualidade de vida e aliviam o sofrimento (por exemplo, em dores crônicas e saúde mental).</li>
                                <li>Estimulam o autocuidado e o autoconhecimento.</li>
                                <li>Apresentam uma boa relação custo/benefício.</li>
                            </ul>
                        </div>
                    </article>

                    <article class="pillar-stack__card" data-stack-card role="listitem" style="--card-rotate: -0.34deg;">
                        <div class="pillar-stack__surface">
                            <div class="pillar-stack__topline">
                                <span class="pillar-stack__kicker">Ponto-chave</span>
                                <span class="pillar-stack__number" aria-hidden="true">05</span>
                            </div>

                            <div class="pillar-stack__icon" aria-hidden="true">
                                <svg viewBox="0 0 24 24" focusable="false">
                                    <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" />
                                    <circle cx="12" cy="12" r="4.2" />
                                </svg>
                            </div>

                            <h4 class="pillar-stack__title">Potencial de Transformação:</h4>
                            <p>a adoção das PICS não deve ser acessória, mas sim uma prática com potencial transformador sobre o modelo de cuidado, desde que sejam coerentes com os valores da humanização e integradas ao processo de trabalho das equipes.</p>
                        </div>
                    </article>
                </pics-pillar-stack>
            </section>

            <section class="pagina-historico-pics__card pagina-historico-pics__card--reflexao" aria-labelledby="unidade-1-pagina-5-reflexao-titulo">
                <div class="pagina-historico-pics__card-icone" aria-hidden="true">
                    <svg viewBox="0 0 48 48" fill="none" focusable="false">
                        <path d="M35.9 31.25c3.22-2.82 5.1-6.7 5.1-10.88C41 12.16 33.39 5.5 24 5.5S7 12.16 7 20.37c0 8.22 7.61 14.88 17 14.88 1.8 0 3.53-.25 5.16-.73L38.5 42l-2.6-10.75Z" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"></path>
                        <path d="M19.2 17.25a5.04 5.04 0 0 1 9.54 2.26c0 3.36-3.66 3.77-4.57 6.18M24.16 30.2h.02" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"></path>
                    </svg>
                </div>

                <div class="pagina-historico-pics__card-conteudo">
                    <h2 id="unidade-1-pagina-5-reflexao-titulo">Questões para Discussão e Reflexão</h2>

                    <ol class="pagina-historico-pics__perguntas">
                        <li>Que estratégias de educação permanente e divulgação são necessárias para que as PICS se tornem uma prática consolidada e procurada, e não dependam apenas do "pioneirismo" do profissional?</li>
                        <li>De que forma a falta de recursos básicos afeta a continuidade e a qualidade da oferta dessas práticas?</li>
                        <li>Como a APS pode usar as PICS de forma mais estratégica e não apenas como "alternativa" para casos difíceis?</li>
                    </ol>
                </div>
            </section>

            <section class="pagina-historico-pics__referencias" aria-labelledby="unidade-1-pagina-5-referencias-titulo">
                <h2 id="unidade-1-pagina-5-referencias-titulo" data-section-rule="none">Referências:</h2>
                <p>QUEIROZ, Neila Alves de; BARBOSA, Fernanda Elizabeth Sena; DUARTE, Wellington Bruno Araujo. Uso das Práticas Integrativas e Complementares em Saúde por profissionais dos Núcleos Ampliados de Saúde da Família e Atenção Básica. Physis: Revista de Saúde Coletiva, Rio de Janeiro, v. 33, 2023.</p>
                <p>SCHVEITZER, Mariana Cabral; ESPER, Marcos Venicio; SILVA, Maria Júlia Paes da. Práticas Integrativas e Complementares na Atenção Primária em Saúde: em busca da humanização do cuidado. O Mundo da Saúde, São Paulo, v. 36, n. 3, p. 442-451, 2012.</p>
            </section>`,
        },
        {
            title: 'Políticas Públicas e Direitos da População nas Práticas Integrativas e Complementares do SUS',
            className: 'pagina-politicas-pics',
            html: `<section class="conteudo-texto-corrido" aria-labelledby="unidade-1-pagina-6-titulo">
                <h2 id="unidade-1-pagina-6-titulo">Políticas Públicas e Direitos da População nas Práticas Integrativas e Complementares do SUS</h2>

                <p>
                    As Práticas Integrativas e Complementares em Saúde (PICS) fazem parte de uma política pública nacional que amplia as possibilidades de cuidado oferecidas pelo Sistema Único de Saúde (SUS). Elas reúnem técnicas e saberes tradicionais e contemporâneos, buscando promover saúde, prevenir doenças e melhorar a qualidade de vida da população. Para entender como essa política funciona, é importante conhecer o marco legal que orienta sua aplicação, os direitos dos usuários e como a oferta dessas práticas se organiza nos serviços de saúde.
                </p>
            </section>

            <section class="pics-policy-slider pics-directives-slider" data-content-slider aria-labelledby="unidade-1-pagina-6-diretrizes-titulo">
                <header class="pics-policy-slider__header pics-directives-slider__header">
                    <div>
                        <p class="pics-policy-slider__eyebrow">PNPIC · Portaria nº 971/2006</p>
                        <h2 id="unidade-1-pagina-6-diretrizes-titulo">Principais diretrizes da Portaria PNPIC</h2>
                        <p>O marco central das PICS reconheceu e organizou sua oferta no SUS. Explore as diretrizes em quatro conjuntos, mantendo o foco no uso seguro, qualificado e acessível.</p>
                    </div>
                    <div class="unit-bonus-marker">
                        <svg class="unit-bonus-marker__art" viewBox="0 0 64 64" width="64" height="64" fill="none" aria-hidden="true" focusable="false">
                            <path d="M7 20C6 6 26 3 40 8s22 18 16 32-21 20-36 15S5 35 7 20Z" fill="currentColor" opacity=".08"/>
                            <path d="M11 34c7-3 14-2 21 2 7-4 14-5 21-2v19c-7-3-14-2-21 2-7-4-14-5-21-2V34Z" fill="#fff" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
                            <path d="M32 36v19M17 40c4-1 7 0 10 2M17 46c4-1 7 0 10 2M37 42c3-2 6-3 10-2M37 48c3-2 6-3 10-2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                            <g stroke="var(--unit-ochre, #bb811d)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M27 24c0-3-4-4-4-9a9 9 0 0 1 18 0c0 5-4 6-4 9H27Z" fill="var(--unit-paper, #f7f6f0)"/>
                                <path d="M28 28h8m-6 4h4M32 2v2M18 8l2 2m24 0 2-2"/>
                            </g>
                        </svg>
                        <span class="unit-bonus-marker__copy">
                            <span class="unit-bonus-marker__eyebrow">Conteúdo extra</span>
                            <strong class="unit-bonus-marker__title">Saiba mais</strong>
                        </span>
                    </div>
                </header>

                <div class="pics-policy-slider__viewport pics-directives-slider__viewport">
                    <article class="pics-directives-slide" id="diretrizes-painel-1" role="tabpanel" data-content-slide aria-labelledby="diretrizes-grupo-1">
                        <h3 class="sr-only" id="diretrizes-grupo-1">Diretrizes 1 a 3</h3>
                        <section class="pics-directive"><div class="pics-directive__heading"><span>01</span>${slideIllustration('shield')}</div><h3>Segurança</h3><ul><li>As práticas ofertadas no SUS devem seguir protocolos clínicos, métodos seguros e ambientes adequados.</li><li>É necessário avaliar riscos e monitorar efeitos.</li></ul></section>
                        <section class="pics-directive"><div class="pics-directive__heading"><span>02</span>${slideIllustration('evidence')}</div><h3>Eficácia</h3><ul><li>Incentivo à produção de pesquisas científicas que comprovem a efetividade das práticas.</li><li>Reconhecimento de evidências da biomedicina, dos saberes tradicionais e das experiências vivenciadas.</li></ul></section>
                        <section class="pics-directive"><div class="pics-directive__heading"><span>03</span>${slideIllustration('access')}</div><h3>Acesso</h3><ul><li>Oferta universal e gratuita, conforme a capacidade de cada município.</li><li>Prioridade para a Atenção Primária em Saúde, porta de entrada do SUS.</li></ul></section>
                    </article>

                    <article class="pics-directives-slide" id="diretrizes-painel-2" role="tabpanel" data-content-slide aria-labelledby="diretrizes-grupo-2">
                        <h3 class="sr-only" id="diretrizes-grupo-2">Diretrizes 4 a 6</h3>
                        <section class="pics-directive"><div class="pics-directive__heading"><span>04</span>${slideIllustration('training')}</div><h3>Qualificação profissional</h3><ul><li>Capacitação contínua por meio de cursos, especializações e formação em serviço.</li><li>Atuação de profissionais habilitados para garantir segurança.</li></ul></section>
                        <section class="pics-directive"><div class="pics-directive__heading"><span>05</span>${slideIllustration('wholePerson')}</div><h3>Integralidade do cuidado</h3><ul><li>Articulação das práticas com outros serviços e níveis de atenção.</li><li>Cuidado mais amplo e centrado na pessoa.</li></ul></section>
                        <section class="pics-directive"><div class="pics-directive__heading"><span>06</span>${slideIllustration('team')}</div><h3>Desenvolvimento multiprofissional</h3><ul><li>Desenvolvimento da política por equipes multiprofissionais.</li><li>Atuação em consonância com os princípios do SUS.</li></ul></section>
                    </article>

                    <article class="pics-directives-slide" id="diretrizes-painel-3" role="tabpanel" data-content-slide aria-labelledby="diretrizes-grupo-3">
                        <h3 class="sr-only" id="diretrizes-grupo-3">Diretrizes 7 a 9</h3>
                        <section class="pics-directive"><div class="pics-directive__heading"><span>07</span>${slideIllustration('growth')}</div><h3>Implementação e fortalecimento</h3><ul><li>Implantar ações e fortalecer iniciativas existentes.</li><li>Buscar mecanismos de financiamento.</li></ul></section>
                        <section class="pics-directive"><div class="pics-directive__heading"><span>08</span>${slideIllustration('broadcast')}</div><h3>Informação e divulgação</h3><ul><li>Informar profissionais, gestores e usuários sobre as PICS.</li><li>Usar metodologias participativas e valorizar o saber popular.</li></ul></section>
                        <section class="pics-directive"><div class="pics-directive__heading"><span>09</span>${slideIllustration('partnership')}</div><h3>Ações intersetoriais</h3><ul><li>Estimular a colaboração com outros setores.</li><li>Favorecer o desenvolvimento integral das ações.</li></ul></section>
                    </article>

                    <article class="pics-directives-slide" id="diretrizes-painel-4" role="tabpanel" data-content-slide aria-labelledby="diretrizes-grupo-4">
                        <h3 class="sr-only" id="diretrizes-grupo-4">Diretrizes 10 a 12</h3>
                        <section class="pics-directive"><div class="pics-directive__heading"><span>10</span>${slideIllustration('dialogue')}</div><h3>Participação social</h3><ul><li>Fortalecer a participação da sociedade.</li><li>Incluir a população nas decisões e ações relacionadas às PICS.</li></ul></section>
                        <section class="pics-directive"><div class="pics-directive__heading"><span>11</span>${slideIllustration('supplies')}</div><h3>Acesso a insumos</h3><ul><li>Garantir medicamentos fitoterápicos, homeopáticos e outros insumos estratégicos.</li><li>Assegurar qualidade e segurança.</li></ul></section>
                        <section class="pics-directive"><div class="pics-directive__heading"><span>12</span>${slideIllustration('evaluation')}</div><h3>Acompanhamento e avaliação</h3><ul><li>Desenvolver ações de acompanhamento e avaliação.</li><li>Produzir informações que instrumentalizem a gestão.</li></ul></section>
                    </article>
                </div>

                <footer class="pics-policy-slider__controls">
                    <button type="button" data-slide-previous aria-label="Mostrar conjunto anterior de diretrizes"><span aria-hidden="true">←</span> Anterior</button>
                    <div class="pics-policy-slider__steps" role="tablist" aria-label="Selecionar conjunto de diretrizes">
                        <button type="button" role="tab" data-slide-to="0" aria-controls="diretrizes-painel-1" aria-label="Diretrizes 1 a 3"></button>
                        <button type="button" role="tab" data-slide-to="1" aria-controls="diretrizes-painel-2" aria-label="Diretrizes 4 a 6"></button>
                        <button type="button" role="tab" data-slide-to="2" aria-controls="diretrizes-painel-3" aria-label="Diretrizes 7 a 9"></button>
                        <button type="button" role="tab" data-slide-to="3" aria-controls="diretrizes-painel-4" aria-label="Diretrizes 10 a 12"></button>
                    </div>
                    <p class="pics-policy-slider__status" aria-live="polite"><span class="sr-only">Conjunto </span><span data-slide-status>1 de 4</span></p>
                    <button type="button" data-slide-next>Próximo <span aria-hidden="true">→</span></button>
                </footer>
                ${slideDownload('directives')}
            </section>

            <section class="conteudo-texto-corrido" aria-labelledby="unidade-1-pagina-6-politicas-titulo">
                <p>
                    Conforme já vimos nas aulas anteriores, depois de 2006 a Política passou por atualizações importantes. Entre 2017 e 2018, novas portarias ampliaram o número de práticas reconhecidas pelo SUS, incluindo yoga, meditação, arteterapia, musicoterapia, reiki, aromaterapia, ayurveda, terapia comunitária integrativa, constelação familiar e várias outras. Essas ampliações reforçam a diversidade cultural e terapêutica presente no país. Além disso, as atualizações incentivaram a formação de profissionais, a produção de pesquisas e o fortalecimento da implementação das PICS nos serviços de saúde, especialmente na Atenção Primária em Saúde.
                </p>

                <h3 id="unidade-1-pagina-6-politicas-titulo" data-section-rule="none">Relação com outras políticas de saúde</h3>

                <p>As PICS dialogam diretamente com várias políticas estruturantes do SUS:</p>
            </section>

            <section class="pics-policy-slider" data-content-slider aria-labelledby="unidade-1-pagina-6-politicas-lista-titulo">
                <header class="pics-policy-slider__header">
                    <div>
                        <p class="pics-policy-slider__eyebrow">Saiba mais <span>· conteúdo interativo</span></p>
                        <h2 id="unidade-1-pagina-6-politicas-lista-titulo">Políticas estruturantes do SUS</h2>
                        <p>Use os controles para perceber como as PICS se conectam a cinco frentes do cuidado público.</p>
                    </div>
                    <div class="unit-bonus-marker">
                        <svg class="unit-bonus-marker__art" viewBox="0 0 64 64" width="64" height="64" fill="none" aria-hidden="true" focusable="false">
                            <path d="M7 20C6 6 26 3 40 8s22 18 16 32-21 20-36 15S5 35 7 20Z" fill="currentColor" opacity=".08"/>
                            <path d="M11 34c7-3 14-2 21 2 7-4 14-5 21-2v19c-7-3-14-2-21 2-7-4-14-5-21-2V34Z" fill="#fff" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
                            <path d="M32 36v19M17 40c4-1 7 0 10 2M17 46c4-1 7 0 10 2M37 42c3-2 6-3 10-2M37 48c3-2 6-3 10-2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                            <g stroke="var(--unit-ochre, #bb811d)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M27 24c0-3-4-4-4-9a9 9 0 0 1 18 0c0 5-4 6-4 9H27Z" fill="var(--unit-paper, #f7f6f0)"/>
                                <path d="M28 28h8m-6 4h4M32 2v2M18 8l2 2m24 0 2-2"/>
                            </g>
                        </svg>
                        <span class="unit-bonus-marker__copy">
                            <span class="unit-bonus-marker__eyebrow">Conteúdo extra</span>
                            <strong class="unit-bonus-marker__title">Saiba mais</strong>
                        </span>
                    </div>
                </header>

                <div class="pics-policy-slider__viewport">
                    <article class="pics-policy-slide" id="politica-painel-1" role="tabpanel" data-content-slide aria-labelledby="politica-slide-1">
                        <div class="pics-policy-slide__visual">${slideIllustration('clinic')}<span class="pics-policy-slide__number">01</span></div>
                        <div><p class="pics-policy-slide__type">Atenção Básica</p><h3 id="politica-slide-1">Política Nacional de Atenção Básica</h3>
                        <ul><li>A maioria das práticas é ofertada na Estratégia Saúde da Família.</li><li>Fortalece ações de promoção, prevenção e cuidado longitudinal.</li></ul></div>
                    </article>
                    <article class="pics-policy-slide" id="politica-painel-2" role="tabpanel" data-content-slide aria-labelledby="politica-slide-2">
                        <div class="pics-policy-slide__visual">${slideIllustration('wellbeing')}<span class="pics-policy-slide__number">02</span></div>
                        <div><p class="pics-policy-slide__type">Promoção da saúde</p><h3 id="politica-slide-2">Política Nacional de Promoção da Saúde (PNPS)</h3>
                        <ul><li>Reconhece as PICS como ferramentas para o autocuidado, a atividade física e a saúde mental.</li><li>Favorece estilos de vida saudáveis no cotidiano dos territórios.</li></ul></div>
                    </article>
                    <article class="pics-policy-slide" id="politica-painel-3" role="tabpanel" data-content-slide aria-labelledby="politica-slide-3">
                        <div class="pics-policy-slide__visual">${slideIllustration('welcome')}<span class="pics-policy-slide__number">03</span></div>
                        <div><p class="pics-policy-slide__type">Humanização</p><h3 id="politica-slide-3">Política Nacional de Humanização (PNH)</h3>
                        <ul><li>Contribui para acolhimento, vínculo, escuta qualificada e valorização da subjetividade.</li><li>Estimula relações mais horizontais entre profissionais e usuários.</li></ul></div>
                    </article>
                    <article class="pics-policy-slide" id="politica-painel-4" role="tabpanel" data-content-slide aria-labelledby="politica-slide-4">
                        <div class="pics-policy-slide__visual">${slideIllustration('mentalHealth')}<span class="pics-policy-slide__number">04</span></div>
                        <div><p class="pics-policy-slide__type">Saúde mental</p><h3 id="politica-slide-4">Política de Saúde Mental</h3>
                        <ul><li>As PICS são utilizadas nos Centros de Atenção Psicossocial (CAPS).</li><li>Podem auxiliar no manejo da ansiedade, depressão, sofrimento emocional e dependência química.</li></ul></div>
                    </article>
                    <article class="pics-policy-slide" id="politica-painel-5" role="tabpanel" data-content-slide aria-labelledby="politica-slide-5">
                        <div class="pics-policy-slide__visual">${slideIllustration('community')}<span class="pics-policy-slide__number">05</span></div>
                        <div><p class="pics-policy-slide__type">Território e cultura</p><h3 id="politica-slide-5">Equidade e populações tradicionais</h3>
                        <ul><li>Reconhece saberes indígenas, afro-brasileiros e comunitários.</li><li>Valoriza práticas ancestrais e terapias culturais.</li><li>Fortalece o cuidado territorial e comunitário.</li></ul></div>
                    </article>
                </div>

                <footer class="pics-policy-slider__controls">
                    <button type="button" data-slide-previous aria-label="Mostrar política anterior"><span aria-hidden="true">←</span> Anterior</button>
                    <div class="pics-policy-slider__steps" role="tablist" aria-label="Selecionar política">
                        <button type="button" role="tab" data-slide-to="0" aria-controls="politica-painel-1" aria-label="Política 1"></button>
                        <button type="button" role="tab" data-slide-to="1" aria-controls="politica-painel-2" aria-label="Política 2"></button>
                        <button type="button" role="tab" data-slide-to="2" aria-controls="politica-painel-3" aria-label="Política 3"></button>
                        <button type="button" role="tab" data-slide-to="3" aria-controls="politica-painel-4" aria-label="Política 4"></button>
                        <button type="button" role="tab" data-slide-to="4" aria-controls="politica-painel-5" aria-label="Política 5"></button>
                    </div>
                    <p class="pics-policy-slider__status" aria-live="polite"><span class="sr-only">Política </span><span data-slide-status>1 de 5</span></p>
                    <button type="button" data-slide-next>Próxima <span aria-hidden="true">→</span></button>
                </footer>
                ${slideDownload('policies')}
            </section>

            <section class="conteudo-texto-corrido" aria-labelledby="unidade-1-pagina-6-direitos-titulo">
                <h3 id="unidade-1-pagina-6-direitos-titulo">Direitos da População em Relação às PICS</h3>
                <p>Do ponto de vista legal e ético, os usuários do SUS têm direitos fundamentais relacionados às PICS. Vamos a eles:</p>
            </section>

            <section class="pics-rights" aria-labelledby="unidade-1-pagina-6-direitos-lista-titulo">
                <header class="pics-rights__header">
                    <div><p>Conheça seus direitos</p><h2 id="unidade-1-pagina-6-direitos-lista-titulo">Direitos fundamentais dos usuários</h2></div>
                    <img src="./assets/images/icones-de-conteudo/saiba-mais-icon.png" width="1254" height="1254" alt="" aria-hidden="true">
                </header>
                <div class="pics-rights__list">
                    <details open>
                        <summary><span>01</span> Direito ao acesso</summary>
                        <div><p>O SUS garante acesso gratuito às PICS, conforme disponibilidade local.</p><p>As práticas devem estar incorporadas na Atenção Básica e em outros pontos da rede.</p><p>Usuários têm direito de solicitar informações sobre onde e como acessá-las.</p></div>
                    </details>
                    <details>
                        <summary><span>02</span> Direito à informação</summary>
                        <div><p>Profissionais devem explicar para que serve a prática, seus possíveis benefícios, riscos e limitações e quem são os responsáveis.</p><p>O usuário deve receber consentimento informado, podendo aceitar ou recusar a prática.</p></div>
                    </details>
                    <details>
                        <summary><span>03</span> Direito à integralidade e pluralidade terapêutica</summary>
                        <div><p>O usuário pode combinar terapias convencionais com práticas integrativas e deve ser respeitado em suas escolhas, crenças e valores culturais.</p><p>A equipe considera as dimensões física, emocional, social, espiritual e comunitária.</p></div>
                    </details>
                    <details>
                        <summary><span>04</span> Direito à segurança e qualidade</summary>
                        <div><p>As PICS devem ser realizadas por profissionais qualificados e seguir normas técnicas, protocolos e diretrizes do Ministério da Saúde.</p><p>O usuário pode denunciar práticas inadequadas ou sem respaldo técnico.</p></div>
                    </details>
                </div>
            </section>

            <section class="conteudo-texto-corrido" aria-label="Atuação das equipes de saúde da família">
                <p>
                    O trabalho das equipes de saúde da família é essencial para a efetividade das PICS. Cabe aos ACS e ACE juntamente com todo corpo de profissionais acolherem as demandas dos usuários, indicarem práticas adequadas, acompanharem o desenvolvimento das atividades e registrarem todas as intervenções nos sistemas de informação. O trabalho interdisciplinar é um dos pilares das PICS, envolvendo diferentes categorias profissionais em ações compartilhadas.
                </p>
            </section>

            <section class="pagina-historico-pics__card pagina-historico-pics__card--resumo" aria-labelledby="unidade-1-pagina-6-conclusao-titulo">
                <div class="pagina-historico-pics__card-icone" aria-hidden="true">
                    <svg viewBox="0 0 48 48" fill="none" focusable="false">
                        <path d="M14 8.5h17l7 7V39a2.5 2.5 0 0 1-2.5 2.5h-21A2.5 2.5 0 0 1 12 39V11a2.5 2.5 0 0 1 2-2.45Z" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"></path>
                        <path d="M30.5 9v7h7M18 23h14M18 29h14M18 35h9" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path>
                    </svg>
                </div>

                <div class="pagina-historico-pics__card-conteudo">
                    <h2 id="unidade-1-pagina-6-conclusao-titulo">Conclusão:</h2>
                    <p>Nesta sessão tivemos a oportunidade de conhecer as principais diretrizes da PNPIC, conhecer a relação das PICS com outras políticas de saúde e conhecer os Direitos da População em relação às PICS.</p>
                    <p>Os benefícios das PICS são amplamente reconhecidos no SUS e pela população. Eles contribuem para a melhoria do bem-estar físico, emocional e mental, reduzindo sintomas como dor, ansiedade e estresse. Também favorecem a redução do uso excessivo de medicamentos e fortalecem a autonomia das pessoas, estimulando o autocuidado e a corresponsabilidade na manutenção da saúde. Além disso, promovem relações mais humanizadas e acolhedoras entre profissionais e usuários, reforçando os princípios basilares do SUS.</p>
                    <p>Sendo assim, as PICS representam um importante instrumento de cuidado integral, ampliando alternativas terapêuticas e fortalecendo práticas que valorizam a diversidade cultural, a promoção da saúde e o protagonismo do usuário dentro das políticas públicas brasileiras.</p>
                </div>
            </section>

            <section class="pagina-historico-pics__card pagina-historico-pics__card--reflexao" aria-labelledby="unidade-1-pagina-6-perguntas-titulo">
                <div class="pagina-historico-pics__card-icone" aria-hidden="true">
                    <svg viewBox="0 0 48 48" fill="none" focusable="false">
                        <path d="M35.9 31.25c3.22-2.82 5.1-6.7 5.1-10.88C41 12.16 33.39 5.5 24 5.5S7 12.16 7 20.37c0 8.22 7.61 14.88 17 14.88 1.8 0 3.53-.25 5.16-.73L38.5 42l-2.6-10.75Z" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"></path>
                        <path d="M19.2 17.25a5.04 5.04 0 0 1 9.54 2.26c0 3.36-3.66 3.77-4.57 6.18M24.16 30.2h.02" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"></path>
                    </svg>
                </div>

                <div class="pagina-historico-pics__card-conteudo">
                    <h2 id="unidade-1-pagina-6-perguntas-titulo">Perguntas:</h2>

                    <ol class="pagina-historico-pics__perguntas">
                        <li>O que significa cuidar da pessoa de forma integral nas PICS?</li>
                        <li>Por que é importante que as PICS sejam oferecidas de forma segura?</li>
                        <li>O que muda quando o profissional é bem capacitado para oferecer uma prática integrativa?</li>
                        <li>Você acha que as pessoas do seu território conseguem acessar as PICS com facilidade? Por quê?</li>
                        <li>Como as PICS podem ajudar no cuidado diário das pessoas atendidas na UBS?</li>
                    </ol>
                </div>
            </section>`,
        },
        {
            title: 'Papel dos ACS e ACE na promoção e fortalecimento das PICS',
            className: 'pagina-flipbook-interativo',
            html: `<section class="unidade-1-flipbook" aria-labelledby="unidade-1-pagina-7-titulo">
                <header class="flipbook-introducao">
                    <p class="flipbook-introducao-etiqueta">Conteúdo complementar</p>

                    <h2 id="unidade-1-pagina-7-titulo" class="flipbook-introducao-titulo">Papel dos ACS e ACE na promoção e fortalecimento das PICS</h2>

                    <p class="flipbook-introducao-descricao">
                        Explore o material abaixo para aprofundar sua compreensão sobre as Práticas Integrativas e Complementares em Saúde (PICS). Você pode folhear pelas bordas das páginas, usar os controles de navegação, ampliar trechos, abrir as miniaturas e entrar em tela cheia.
                    </p>
                </header>

                <pics-flipbook
                    src="./assets/flipbook/pdf/HQ_page-0001.pdf"
                    title="Papel dos ACS e ACE na promoção e fortalecimento das PICS">
                </pics-flipbook>

                <aside class="flipbook-reflexao" aria-label="Para refletir">
                    <p><strong>Para refletir:</strong> durante a leitura, identifique quais práticas de cuidado são apresentadas e como elas podem contribuir para a promoção da saúde, o autocuidado e o cuidado integral.</p>
                </aside>
            </section>`,
        },
        {
            title: 'Leitura Complementar, Dialogando com a Prática e Avaliação',
            className: 'pagina-recursos-unidade-1',
            html: `<section class="pics-resource-hub" aria-labelledby="unidade-1-pagina-8-titulo">
                <header class="pics-resource-hub__header">
                    <p class="pics-resource-hub__eyebrow">Encerramento da unidade</p>
                    <h2 id="unidade-1-pagina-8-titulo">Aprofunde, compartilhe e verifique sua aprendizagem</h2>
                    <p>Três próximos passos, reunidos em uma única área: uma leitura para consulta, uma conversa com a turma e a avaliação da Unidade 1.</p>
                </header>

                <div class="pics-resource-hub__layout">
                    <article class="pics-resource-row" aria-labelledby="unidade-1-pagina-8-leitura-titulo" aria-describedby="unidade-1-pagina-8-leitura-descricao">
                        <img class="pics-resource-icon" src="./assets/images/icones-de-conteudo/material-complementar-icon.png" width="1254" height="1254" alt="" aria-hidden="true">
                        <div>
                            <p class="pics-resource-format">Material complementar · PDF</p>
                            <h3 id="unidade-1-pagina-8-leitura-titulo">Leitura Complementar</h3>
                            <p id="unidade-1-pagina-8-leitura-descricao">Aprofunde seus conhecimentos com a linha do tempo da Coordenação Nacional de Práticas Integrativas e Complementares em Saúde (CNPICS), acompanhando seus principais marcos e acontecimentos.</p>
                            <a class="pics-resource-hub__action" href="./assets/documents/unidade-1/linha-do-tempo-cnpics.pdf" target="_blank" rel="noopener noreferrer" aria-label="Abrir a leitura complementar Linha do tempo CNPICS em uma nova aba">Abrir linha do tempo <span aria-hidden="true">↗</span></a>
                        </div>
                    </article>

                    <article class="pics-resource-row" aria-labelledby="unidade-1-pagina-8-forum-titulo" aria-describedby="unidade-1-pagina-8-forum-descricao">
                        <img class="pics-resource-icon" src="./assets/images/icones-de-conteudo/dialogando-com-pratica-icon.png" width="1254" height="1254" alt="" aria-hidden="true">
                        <div>
                            <p class="pics-resource-format">Dialogando com a prática · Fórum</p>
                            <h3 id="unidade-1-pagina-8-forum-titulo">Leve o conteúdo ao território</h3>
                            <p id="unidade-1-pagina-8-forum-descricao">Compartilhe experiências e relacione a unidade com a atuação cotidiana dos ACS e ACE.</p>
                            <a class="pics-resource-hub__action" href="https://docenciaimpar.com.br/mod/forum/view.php?id=6" data-config-link="forumUrl" aria-label="Acessar o fórum Dialogando com a Prática">Acessar fórum <span aria-hidden="true">→</span></a>
                        </div>
                    </article>

                    <article class="pics-resource-row" aria-labelledby="unidade-1-pagina-8-avaliacao-titulo" aria-describedby="unidade-1-pagina-8-avaliacao-descricao">
                        <img class="pics-resource-icon" src="./assets/images/icones-de-conteudo/avaliacao-icon.png" width="1254" height="1254" alt="" aria-hidden="true">
                        <div>
                            <p class="pics-resource-format">Avaliação · Questionário</p>
                            <h3 id="unidade-1-pagina-8-avaliacao-titulo">Conclua a Unidade 1</h3>
                            <p id="unidade-1-pagina-8-avaliacao-descricao">Responda a 05 questões de múltipla escolha e verifique os pontos essenciais do percurso.</p>
                            <a class="pics-resource-hub__action" href="https://docenciaimpar.com.br/mod/quiz/view.php?id=2" data-config-link="unitOneAssessmentUrl" aria-label="Acessar a avaliação da Unidade 1">Iniciar avaliação <span aria-hidden="true">→</span></a>
                        </div>
                    </article>
                </div>
            </section>

            <section class="pagina-historico-pics__referencias" aria-labelledby="unidade-1-pagina-8-referencias-titulo">
                <h2 id="unidade-1-pagina-8-referencias-titulo" data-section-rule="none">Referências:</h2>
                <p>BARROS, Nelson Filice de; SPADACIO, Cristiane; COSTA, Marcelo Viana da. Trabalho interprofissional e as Práticas Integrativas e Complementares no contexto da Atenção Primária à Saúde: potenciais e desafios. Saúde Debate, v. 42, número especial 1, p. 163–173, 2018.</p>
                <p>BRASIL. Ministério da Saúde. Política Nacional de Práticas Integrativas e Complementares no SUS (PNPIC). Portaria nº 971, de 03 de maio de 2006. Brasília: Ministério da Saúde, 2006.</p>
                <p>BRASIL. Ministério da Saúde. Política Nacional de Promoção da Saúde. Brasília: Ministério da Saúde, 2010.</p>
                <p>BRASIL. Ministério da Saúde. Política Nacional de Humanização (PNH): HumanizaSUS. Brasília: MS, 2013.</p>
                <p>ORGANIZAÇÃO MUNDIAL DA SAÚDE (OMS). WHO Traditional Medicine Strategy 2025–2034. Geneva: World Health Organization, 2025. Disponível em: Organização Mundial da Saúde – WHO Global Traditional Medicine Centre.</p>
            </section>`,
        },
    ],
};
