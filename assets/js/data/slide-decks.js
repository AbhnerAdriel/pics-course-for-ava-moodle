// Usado pelos botões de download e pelo exportador dos PDFs.
// pages conta os slides de conteúdo; cada PDF tem uma capa adicional.
export const slideDecks = {
    directives: {
        title: 'Principais diretrizes da Portaria PNPIC',
        unit: 'unidade-1',
        page: 6,
        selector: '.pics-directives-slider',
        file: 'slides-diretrizes-pnpic.pdf',
        pages: 4,
    },
    policies: {
        title: 'Políticas estruturantes do SUS',
        unit: 'unidade-1',
        page: 6,
        selector: '[aria-labelledby="unidade-1-pagina-6-politicas-lista-titulo"]',
        file: 'slides-politicas-estruturantes-sus.pdf',
        pages: 5,
    },
    plantSafety: {
        title: 'Plantas medicinais: uso seguro, orientações básicas e riscos do uso inadequado',
        unit: 'unidade-2',
        page: 2,
        selector: '.u2-plant-safety',
        file: 'slides-plantas-medicinais-uso-seguro.pdf',
        pages: 8,
    },
};

export function slidePdfUrl(deck) {
    return `./assets/documents/${deck.unit}/${deck.file}`;
}
