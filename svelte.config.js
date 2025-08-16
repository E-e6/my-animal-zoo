import adapter from '@sveltejs/adapter-auto';
import sveltePreprocess from 'svelte-preprocess';

/** @type {import('@sveltejs/kit').Config} */
const config = {
    // use sveltePreprocess instead of vitePreprocess
    preprocess: sveltePreprocess(),

    kit: {
        adapter: adapter()
    }
};

export default config;