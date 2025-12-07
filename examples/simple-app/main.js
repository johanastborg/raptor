import { Component, Router } from '../../src/index.js';

// --- Components ---

class HomePage extends Component {
    render() {
        return `
            <div>
                <h1>Home Page</h1>
                <p>Welcome to the Raptor Framework example!</p>
            </div>
        `;
    }
}

class AboutPage extends Component {
    render() {
        return `
            <div>
                <h1>About Page</h1>
                <p>This is a lightweight framework built from scratch.</p>
            </div>
        `;
    }
}

class Counter extends Component {
    constructor() {
        super();
        this.state = { count: 0 };
    }

    increment() {
        this.setState({ count: this.state.count + 1 });
    }

    render() {
        return `
            <div class="counter">
                <h2>Counter Component</h2>
                <p>Count: ${this.state.count}</p>
                <button id="btn-inc">Increment</button>
            </div>
        `;
    }

    onMount() {
        this.element.querySelector('#btn-inc').addEventListener('click', () => {
            this.increment();
        });
    }
}

// --- Main App Component ---

class App extends Component {
    render() {
        return `
            <div>
                <nav>
                    <a id="link-home">Home</a>
                    <a id="link-about">About</a>
                    <a id="link-counter">Counter</a>
                </nav>
                <div id="router-outlet"></div>
            </div>
        `;
    }

    onMount() {
        // Setup Router
        const router = new Router([
            { path: '/', component: HomePage },
            { path: '/about', component: AboutPage },
            { path: '/counter', component: Counter }
        ]);

        const outlet = this.element.querySelector('#router-outlet');
        router.init(outlet);

        // Navigation Links
        this.element.querySelector('#link-home').addEventListener('click', () => router.navigate('/'));
        this.element.querySelector('#link-about').addEventListener('click', () => router.navigate('/about'));
        this.element.querySelector('#link-counter').addEventListener('click', () => router.navigate('/counter'));
    }
}

// --- Initialization ---

const app = new App();
app.mount(document.getElementById('app'));
