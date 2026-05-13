import { defineConfig } from 'astro/config';

const repoName = process.env.GITHUB_REPOSITORY?.split('/')[1] || 'gabrielMoraru';

// https://astro.build/config
export default defineConfig({
  site: 'https://filipobrijan.github.io/gabrielMoraru',
  base: process.env.NODE_ENV === 'production' ? `/${repoName}` : '/',
});
