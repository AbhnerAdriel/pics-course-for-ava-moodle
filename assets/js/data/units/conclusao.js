import {libraryIcon} from '../../components/library-icons.js';
import {slideIllustration} from '../../components/slide-illustrations.js';

export const conclusionUnit = {
    slug: 'conclusao',
    eyebrow: 'Conclusão',
    title: 'Autoavaliação e Avaliação do módulo',
    bannerTitle: 'Conclusão',
    bannerSubtitle: 'Autoavaliação e Avaliação do módulo',
    menuTitle: 'Conclusão do módulo',
    pages: [
        {
            title: 'Autoavaliação e Avaliação do módulo',
            className: 'pagina-conclusao',
            html: `<header class="module-conclusion__intro unit-section-header">
                <div class="unit-section-rule"><span class="unit-badge">Conclusão</span></div>
                <h2 id="conclusao-titulo" data-section-rule="none">Reflita sobre o seu percurso</h2>
                <div class="unit-prose">
                    <p>Ao concluir os estudos deste módulo, reserve um momento para reconhecer suas aprendizagens e realizar as duas atividades a seguir.</p>
                </div>
            </header>

            <section class="module-assessment" id="autoavaliacao" aria-labelledby="autoavaliacao-titulo">
                <div class="unit-section-rule"><span class="unit-badge">01 · Sua aprendizagem</span></div>
                <div class="module-assessment__body">
                    <div class="module-assessment__copy">
                        <h2 id="autoavaliacao-titulo" data-section-rule="none">Autoavaliação</h2>
                        <div class="unit-prose">
                            <p>Reconheça seus avanços e identifique os temas que deseja retomar. Reflita sobre o que aprendeu e sobre como esses conhecimentos se conectam à sua atuação no território.</p>
                        </div>
                        <div class="module-assessment__actions">
                            <a class="module-assessment__button" href="https://docenciaimpar.com.br/mod/quiz/view.php?id=12"
                                data-config-link="selfAssessmentUrl" target="_blank" rel="noopener noreferrer"
                                aria-describedby="autoavaliacao-nova-aba">Acessar autoavaliação ${libraryIcon('external')}</a>
                            <span class="module-assessment__note" id="autoavaliacao-nova-aba">Abre em uma nova aba.</span>
                        </div>
                    </div>
                    <div class="module-assessment__art" aria-hidden="true">${slideIllustration('training')}</div>
                </div>
            </section>

            <section class="module-assessment" id="avaliacao-modulo" aria-labelledby="avaliacao-modulo-titulo">
                <div class="unit-section-rule"><span class="unit-badge">02 · Avaliação</span></div>
                <div class="module-assessment__body">
                    <div class="module-assessment__copy">
                        <h2 id="avaliacao-modulo-titulo" data-section-rule="none">Avaliação do módulo</h2>
                        <div class="unit-prose">
                            <p>Acesse a atividade de avaliação do módulo para concluir esta etapa do seu percurso. Reserve um momento para realizá-la com atenção.</p>
                        </div>
                        <div class="module-assessment__actions">
                            <a class="module-assessment__button" href="https://docenciaimpar.com.br/mod/quiz/view.php?id=13"
                                data-config-link="moduleAssessmentUrl" target="_blank" rel="noopener noreferrer"
                                aria-describedby="avaliacao-modulo-nova-aba">Acessar avaliação do módulo ${libraryIcon('external')}</a>
                            <span class="module-assessment__note" id="avaliacao-modulo-nova-aba">Abre em uma nova aba.</span>
                        </div>
                    </div>
                    <div class="module-assessment__art" aria-hidden="true">${slideIllustration('evaluation')}</div>
                </div>
            </section>`,
        },
    ],
};
