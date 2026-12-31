// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
  site: 'https://mutisyamulli.github.io',
  base: '/Portfolio',
  // Addresses that were public before the site was reorganised.
  redirects: {
    '/case-studies': '/Portfolio/writing/',
    '/samples': '/Portfolio/writing/',
    '/ai-workflow': '/Portfolio/projects/#ai',
    '/projects/documentation-commands': '/Portfolio/projects/writing-tools/',
  },
  integrations: [
    // Written samples live in src/content/docs/docs/ and are served under /docs/.
    starlight({
      title: 'Anthony Mutisya: writing samples',
      customCss: ['./src/styles/docs.css'],
      sidebar: [
        { label: 'About these samples', slug: 'docs' },
        {
          label: 'Non-technical readers',
          items: ['docs/review-a-pull-request', 'docs/account-not-connected'],
        },
        {
          label: 'Developers',
          items: ['docs/api-settings', 'docs/serve-help-in-app'],
        },
        { label: 'Back to portfolio', link: '/' },
      ],
    }),
  ],
});
