/**
 * Parses an HTML string and returns a DOM element.
 * @param {string} htmlString
 * @returns {HTMLElement}
 */
export function createElementFromHTML(htmlString) {
    const div = document.createElement('div');
    div.innerHTML = htmlString.trim();
    return div.firstChild;
}

/**
 * Selects an element from the DOM.
 * @param {string} selector
 * @returns {Element}
 */
export function $(selector) {
    return document.querySelector(selector);
}
