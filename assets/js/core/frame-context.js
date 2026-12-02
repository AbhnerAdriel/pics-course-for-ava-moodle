/** Detecta incorporação sem acessar o DOM da página que contém o recurso. */
export function isEmbedded(view = globalThis.window) {
    return Boolean(view?.self && view.self !== view.top);
}

export function initializeFrameContext(root = document, view = globalThis.window) {
    const embedded = isEmbedded(view);
    root.documentElement.classList[embedded ? 'add' : 'remove']('is-embedded');
    return embedded;
}
