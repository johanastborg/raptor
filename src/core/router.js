export class Router {
    constructor(routes) {
        this.routes = routes;
        this.rootElement = null;
        this.currentPath = null;

        window.addEventListener('popstate', () => {
            this.handleRoute(window.location.pathname);
        });
    }

    /**
     * Initialize the router with a root element.
     * @param {HTMLElement} rootElement
     */
    init(rootElement) {
        this.rootElement = rootElement;
        this.handleRoute(window.location.pathname);
    }

    /**
     * Navigate to a specific path.
     * @param {string} path
     */
    navigate(path) {
        window.history.pushState({}, '', path);
        this.handleRoute(path);
    }

    /**
     * Handle routing logic.
     * @param {string} path
     */
    handleRoute(path) {
        // Simple matching logic
        let matchedRoute = this.routes.find(route => route.path === path);

        if (!matchedRoute) {
             // Fallback to 404 or root if not found
             matchedRoute = this.routes.find(route => route.path === '*');
        }

        if (matchedRoute) {
            this.currentPath = path;
            const component = new matchedRoute.component();
            component.mount(this.rootElement);
        }
    }
}
