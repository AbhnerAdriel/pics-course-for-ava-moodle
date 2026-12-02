import {activities, settings} from '../../course-connections.js';

// As conexões Moodle e as opções de persistência ficam em /course-connections.js.
export const appConfig = Object.freeze({
    ...activities,
    ...settings,
    unitThreeDocuments: {
        'u3-mapa-evidencias-yoga.pdf': encodeURI('./assets/documents/unidade-3/u3-mapa-evidencias-yoga.pdf'),
        'u3-asana-pranayama-mudra-bandha.pdf': encodeURI('./assets/documents/unidade-3/Asana Pranayama Mudra Bandha Complete Opt OCR.pdf'),
        'u3-yoga-para-nervosos.pdf': './assets/documents/unidade-3/02.-Yoga-para-nervosos-autor-Oswaldo-Paulino.pdf',
        'u3-mapa-evidencias-meditacao.pdf': encodeURI('./assets/documents/unidade-3/u3-mapa-evidencias-meditacao.pdf'),
        'u3-arte-da-meditacao-goleman.pdf': './assets/documents/unidade-3/Daniel-Goleman-_-A-Arte-da-Meditacao.pdf',
    }, // PDFs compartilhados pelas aulas e pela biblioteca da Unidade 3.
});
