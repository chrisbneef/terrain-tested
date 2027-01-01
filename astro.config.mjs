import { satteri } from '@astrojs/markdown-satteri';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { baseUrl, dealerUrl, fluidAnalysis } from './src/site.config.mjs';
import deployment from './vercel.json' with { type: 'json' };

// Mirror these literal Vercel paths in Astro development without building redirect pages.
function localRedirects(server) {
  server.middlewares.use((req, res, next) => {
    const [path, query] = req.url.split(/\?(.*)/);
    const rule = deployment.redirects.find(({ source }) => source === path || source === path + '/');
    if (!rule) return next();
    const location = rule.destination + (query ? '?' + query : '');
    res.writeHead(rule.permanent ? 308 : 307, { Location: location });
    res.end();
  });
}

// Markdown product references need the same dealer attribution as Astro buttons.
const dealerProductLinks = {
  name: 'dealer-product-links',
  link(node, ctx) {
    if (node.url.startsWith('https://www.amsoil.com/p/')) {
      ctx.replaceNode(node, { ...node, url: dealerUrl(node.url) });
    }
  },
};

export default defineConfig({
  markdown: { processor: satteri({ mdastPlugins: [dealerProductLinks] }) },
  vite: {
    plugins: [{
      name: 'local-site-redirects',
      configureServer: localRedirects,
    }],
  },
  site: baseUrl,
  trailingSlash: 'always',
  integrations: [
    {
      name: "local-drafts",
      hooks: {
        "astro:config:setup"({ command, injectRoute }) {
          if (!fluidAnalysis.draft || command === "dev") {
            injectRoute({ pattern: fluidAnalysis.href, entrypoint: "./src/drafts/fluid-analysis.astro" });
          }
        },
      },
    },
    sitemap({
      filter: (page) =>
        new URL(page).pathname.replace(/\/$/, '') !== '/dealer-badge',
    }),
  ],
});
