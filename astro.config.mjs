// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://timbal.dev',
  integrations: [
    starlight({
      title: 'timbal.dev',
      description:
        'Production-grade 12-Week Data Engineering roadmap, 30-Day PostgreSQL 14+ SQL Mastery, and 30-Day Python for Data Engineering.',
	  favicon: '/favicon.svg',
	  components: {
        Header: './src/components/overrides/Header.astro',
        ThemeSelect: './src/components/overrides/ThemeToggle.astro',
        TableOfContents: './src/components/overrides/RightSidebar.astro',
      },
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/preet717' },
        { icon: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/company/timbal-dev' },
      ],
      editLink: {
        baseUrl: 'https://github.com/preet717/timbal/edit/main/',
      },
      customCss: [
        '@fontsource/inter/400.css',
        '@fontsource/inter/600.css',
        '@fontsource/inter/700.css',
        '@fontsource/jetbrains-mono/400.css',
        '@fontsource/jetbrains-mono/600.css',
        './src/styles/custom.css',
      ],
      sidebar: [
        {
          label: 'Overview',
          items: [{ label: 'Home & Master Dashboard', slug: '' }],
        },
        {
          label: '30-Day SQL Mastery',
          collapsed: false,
          items: [{ autogenerate: { directory: 'sql-30-days' } }],
        },
        {
          label: '30-Day Python for DE',
          collapsed: false,
          items: [{ autogenerate: { directory: 'python-30-days' } }],
        },
        {
          label: '12-Week DE Roadmap',
          collapsed: false,
          items: [{ autogenerate: { directory: 'de-roadmap' } }],
        },
        // Uncomment once these .mdx pages are created:
        // {
        //   label: 'Career & Interviews',
        //   items: [
        //     { label: 'Timetable & Study Plan', slug: 'career/timetable' },
        //     { label: 'Job Search OS', slug: 'career/job-search-os' },
        //     { label: 'Interview Corner', slug: 'interview-corner' },
        //   ],
        // },
      ],
    }),
  ],
});