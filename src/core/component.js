import { createElementFromHTML } from '../utils/dom.js';

export class Component {
    constructor(props = {}) {
        this.props = props;
        this.state = {};
        this.element = null;
    }

    /**
     * Updates the state and re-renders the component.
     * @param {object} newState
     */
    setState(newState) {
        this.state = { ...this.state, ...newState };
        this.update();
    }

    /**
     * Returns the HTML template string.
     * Must be implemented by subclasses.
     * @returns {string}
     */
    render() {
        throw new Error('Component must implement render method');
    }

    /**
     * Lifecycle method called after the component is added to the DOM.
     */
    onMount() {}

    /**
     * Mounts the component to a DOM container.
     * @param {HTMLElement} container
     */
    mount(container) {
        const html = this.render();
        this.element = createElementFromHTML(html);

        // Clear container and append new element
        container.innerHTML = '';
        container.appendChild(this.element);

        this.onMount();
    }

    /**
     * Re-renders the component and updates the DOM.
     */
    update() {
        if (!this.element) return;

        const newHtml = this.render();
        const newElement = createElementFromHTML(newHtml);

        this.element.replaceWith(newElement);
        this.element = newElement;

        // Re-trigger onMount to attach event listeners
        this.onMount();
    }
}
