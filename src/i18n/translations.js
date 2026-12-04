// ponytail: Contains only active 'en' locale. Add 'vi' and 'zh' when multi-language UI is re-enabled.
export const translations = {
  en: {
    nav: {
      about: 'About',
      experience: 'Experience',
      projects: 'Projects',
      skills: 'Skills',
      contact: 'Contact',
      terminal: 'Terminal'
    },
    hero: {
      status: 'Open to opportunities',
      greeting: "Hi, I'm",
      title: 'Backend Engineer',
      bio: 'Backend Engineer with 5+ years of production experience in PHP (Laravel) and MySQL, scaling batch integrations (1M+ SKUs) and modernizing legacy platforms. Also building personal Go projects and contributing to Laravel Telescope.',
      location: 'Ho Chi Minh City, Vietnam',
      viewProjects: 'View Projects',
      getInTouch: 'Contact Me',
      copyEmail: 'Copy Email',
      emailCopied: 'Copied!'
    },
    sysinfo: {
      os: 'Arch Linux / CachyOS',
      shell: 'fish shell',
      term: 'Ghostty',
      editor: 'Neovim',
      wm: 'Wayland (niri)',
      uptime: 'Online',
      focus: 'PHP (Laravel) & MySQL'
    },
    about: {
      sectionNumber: '01. ABOUT',
      heading: 'About Me',
      subheading: 'cat ~/about/bio.txt',
      p1: 'Backend Engineer with 5+ years of production experience in PHP (Laravel) and MySQL. Scaled and stabilized a 60+ batch e-commerce platform (1M+ SKUs) for Japanese marketplaces (Rakuten, Yahoo! Shopping), drove its migration to PHP 8.4 / Laravel 12 with a teammate, and served as its Sole Backend Engineer.',
      p2: 'Focused on PHP/Laravel backend roles while building personal projects in Go and PostgreSQL. Daily workstation runs Arch Linux and CachyOS.',
      coreValuesTitle: 'Open Source & Engineering Focus',
      coreValues:
        'Contributor to Laravel Telescope (2 merged PRs: #1669, #1671). Focused on batch reliability, relational query performance, and incremental legacy migrations.',
      educationLabel: 'Education',
      education: 'Ton Duc Thang University, Computer Software Engineering (2017 - 2020)',
      languagesLabel: 'Languages',
      languages: 'Vietnamese (Native), English (Technical reading), Chinese (HSK 3)'
    },
    experience: {
      heading: 'Work & Learning Timeline',
      subheading: 'git log --oneline',
      items: [
        {
          period: 'Mar 2021 - Oct 2026',
          company: 'Rivercrane Vietnam',
          roles: [
            {
              role: 'Backend Engineer (Webike Product Team)',
              hash: 'a4c8e12',
              description:
                'Drove a 5-month PHP 5.6 -> 8.4 / Laravel 5.2 -> 12 migration across 60+ production batches and the internal staff portal with a teammate, then served as Sole Backend Engineer. Resolved OOM crashes (1M+ SKUs), 3+ hour MySQL query stalls, and cut image pull time from 1-2h to 5-15m. Added maintenance-aware batch pause/resume using Gemini (laravel/ai) structured output with an Inertia.js / Vue.js screen, Puppeteer (CDP) automation for API-less portals, TSV/CSV export pipelines with webhook alerts, and helped migrate the SCM portal to REST APIs + Vue.js SPA (Redis for master data caching). Handled requirements analysis through detail design, manual test cases, and release handoff.'
            },
            {
              role: 'Backend Engineer (B2B Outsource Team)',
              hash: '7d0c70b',
              description:
                'Developed RESTful APIs for enterprise contract lifecycles and third-party approval workflows, and addressed deep-pagination slowdowns over large JSON payloads. Built React.js management screens integrated with the APIs. Worked with a Bridge SE (BrSE), wrote manual test cases, and peer-tested features.'
            }
          ]
        },
        {
          period: 'Oct 2020 - Mar 2021',
          company: 'Anflash Technology',
          roles: [
            {
              role: 'Backend Engineer',
              hash: '3f9b204',
              description:
                'Built core e-commerce modules and inventory sync for Casio Vietnam - Anh Khue, and integrated payment gateways and e-wallets (Alepay, MoMo, VNPay, ZaloPay) including installment flows.',
              link: {
                label: 'casio.anhkhue.com',
                href: 'https://casio.anhkhue.com'
              }
            }
          ]
        }
      ]
    },
    projects: {
      sectionNumber: '02. PROJECTS',
      heading: 'Projects & Work',
      subheading: 'ls -la ~/projects',
      privateBadge: 'Private / Company',
      publicBadge: 'Open Source',
      viewSource: 'Source',
      liveDemo: 'Healthcheck API',
      items: [
        {
          id: 'ecommerce-batch-platform',
          title: 'E-Commerce Batch Platform',
          description:
            'High-volume batch sync platform (60+ jobs, 1M+ SKUs) and internal staff portal for Japanese marketplaces. Migrated from PHP 5.6 / Laravel 5.2 to PHP 8.4 / Laravel 12, with automated maintenance pause/resume and browser automation for partner portals.',
          tags: ['PHP 8.4', 'Laravel 12', 'MySQL', 'Vue.js', 'Inertia.js', 'Docker'],
          category: 'Company Work',
          private: true,
          github: '',
          demo: '',
          featured: true
        },
        {
          id: 'contract-management-system',
          title: 'Enterprise Contract & Document System',
          description:
            'Enterprise contract lifecycle and negotiation RESTful APIs integrated with a third-party electronic approval engine, paired with React.js workflow screens.',
          tags: ['PHP', 'Laravel', 'MySQL', 'React.js', 'REST API'],
          category: 'Company Work',
          private: true,
          github: '',
          demo: '',
          featured: false
        },
        {
          id: 'laravel-telescope',
          title: 'Laravel Telescope (2 Merged PRs)',
          description:
            'Two merged upstream pull requests (#1669 and #1671) filtering automatic Chrome DevTools probes from default request logs and fixing dump collapse toggles in the Vue UI.',
          tags: ['PHP', 'Laravel', 'Vue.js', 'Open Source'],
          category: 'Open Source',
          private: false,
          github:
            'https://github.com/laravel/telescope/pulls?q=is%3Apr+author%3Ahaminh7036+state%3Amerged',
          demo: '',
          featured: true
        },
        {
          id: 'expense-go',
          title: 'Expense-Go REST API',
          description:
            'Personal expense tracking REST API in Go backed by managed PostgreSQL. Packaged with Docker Compose and deployed on GCP behind Nginx and Cloudflare TLS (public /health endpoint).',
          tags: ['Go', 'PostgreSQL', 'Docker Compose', 'Nginx', 'GCP'],
          category: 'Hobby & Personal',
          private: true,
          github: '',
          demo: 'https://api.mingdev.io.vn/health',
          featured: true
        },
        {
          id: 'whoami',
          title: 'whoami - Personal Portfolio',
          description:
            'Personal portfolio built with Vue 3, Vite, and Tailwind CSS using the Hallmark Studio proof-sheet theme.',
          tags: ['Vue 3', 'Tailwind CSS', 'Vite'],
          category: 'Hobby & Personal',
          private: false,
          github: 'https://github.com/haminh7036/whoami',
          demo: '',
          featured: true
        },
        {
          id: 'neovim-config',
          title: 'Neovim Lua Config',
          description:
            'Modular Neovim configuration in Lua for PHP/Laravel, Go, and web development.',
          tags: ['Lua', 'Neovim', 'LSP', 'Treesitter'],
          category: 'Hobby & Personal',
          private: false,
          github: 'https://github.com/haminh7036/neovim-config',
          demo: '',
          featured: false
        }
      ]
    },
    skills: {
      sectionNumber: '03. SKILLS',
      heading: 'Skills & Tools',
      subheading: 'tree ~/skills',
      categories: [
        {
          name: 'Backend & Databases',
          items: [
            'PHP (5.6 -> 8.4) / Laravel (5.2 -> 12)',
            'MySQL (EXPLAIN & Keyset Pagination)',
            'Symfony Process & RESTful APIs',
            'ETL / Batch Processing & PostgreSQL',
            'Go (Personal Projects)'
          ]
        },
        {
          name: 'Frontend, Automation & Infra',
          items: [
            'Inertia.js / Vue.js / React.js / Tailwind CSS',
            'Node.js & Puppeteer (CDP)',
            'Docker & Nginx & PHP-FPM',
            'Google Cloud Platform (GCP) & Cloudflare',
            'Linux & Git'
          ]
        },
        {
          name: 'Environment & Daily Setup',
          items: [
            'Arch Linux & CachyOS',
            'Neovim (Lua)',
            'Ghostty Terminal & Fish Shell',
            'Wayland (niri)',
            'AI-assisted workflow (Claude Code, Antigravity)'
          ]
        }
      ]
    },
    contact: {
      sectionNumber: '04. CONTACT',
      heading: 'Get in Touch',
      subheading: 'ssh contact',
      intro:
        'If you have an opportunity, project question, or just want to connect about PHP, Go, or Linux setups, feel free to send an email.',
      sendEmail: 'Send Email',
      copyAddress: 'Copy Email',
      github: 'GitHub',
      linkedin: 'LinkedIn'
    },
    footer: {
      rights: 'All rights reserved.',
      builtWith: 'Built with Vue 3, Vite & Tailwind CSS',
      kernel: 'Arch Linux / CachyOS • Fish Shell • Ghostty'
    }
  }
}
