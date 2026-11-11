import {slideDecks, slidePdfUrl} from '../data/slide-decks.js';
import {libraryIcon} from './library-icons.js';

export function slideDownload(deckId) {
    const deck = slideDecks[deckId];
    return `<div class="pics-slide-download">
        <a class="pics-slide-download__button" href="${slidePdfUrl(deck)}" download="${deck.file}"
            aria-label="Baixar slides em PDF: ${deck.title} (capa e ${deck.pages} slides)">
            ${libraryIcon('download')}<span>Baixar slides em PDF</span>
        </a>
        <span class="pics-slide-download__info">Capa + ${deck.pages} slides · Um slide por página</span>
    </div>`;
}
