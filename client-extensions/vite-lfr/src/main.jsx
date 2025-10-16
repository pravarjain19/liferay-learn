
import React from 'react';
import {createRoot} from 'react-dom/client';
import  '../@vite/refresh.js'
import App from './App';


class LiferaySampleCustomElement extends HTMLElement {
    connectedCallback() {
        createRoot(this).render(<App />);
    }
}

if (!customElements.get('liferay-sample-custom-element-6')) {
    customElements.define(
        'liferay-sample-custom-element-6',
        LiferaySampleCustomElement
    );
}
