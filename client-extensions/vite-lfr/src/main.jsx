import React from 'react';
import {createRoot} from 'react-dom/client';
import '../@vite/refresh.js'
import App from './App';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import {
    QueryClient,
    QueryClientProvider,
} from '@tanstack/react-query'

const queryClient = new QueryClient({
    staleTime: 5  * 1000,
    cacheTime: 1000  * 10
})
class LiferaySampleCustomElement extends HTMLElement {
    connectedCallback() {
        createRoot(this).render(
            <QueryClientProvider client={queryClient}>
                <ReactQueryDevtools initialIsOpen={false} />
                <App/>
            </QueryClientProvider>
        );
    }
}

if (!customElements.get('liferay-sample-custom-element-6')) {
    customElements.define(
        'liferay-sample-custom-element-6',
        LiferaySampleCustomElement
    );
}
