import React, { useState, useEffect } from 'react';
import { CheckCircle2, Circle, ChevronDown, ChevronRight, Award, BookOpen, Code, Database, Globe, Rocket, ExternalLink, Lightbulb } from 'lucide-react';

const FullStackRoadmap = () => {
  const [progress, setProgress] = useState({});
  const [expandedSections, setExpandedSections] = useState({});
  const [expandedTopics, setExpandedTopics] = useState({});

  const roadmapData = [
    {
      id: 'foundation',
      title: 'Foundation',
      icon: BookOpen,
      color: 'bg-blue-500',
      description: 'Essential basics every developer needs',
      topics: [
        {
          id: 'internet',
          name: 'How the Internet Works',
          subtopics: ['HTTP/HTTPS', 'DNS', 'Domain Names', 'Hosting', 'Browsers'],
          resources: [
            { name: 'How Does the Internet Work? (MDN)', url: 'https://developer.mozilla.org/en-US/docs/Learn/Common_questions/Web_mechanics/How_does_the_Internet_work' },
            { name: 'Introduction to HTTP', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP' },
            { name: 'DNS Explained (Cloudflare)', url: 'https://www.cloudflare.com/learning/dns/what-is-dns/' }
          ],
          projects: [
            'Build a simple webpage and deploy it on GitHub Pages',
            'Create a network diagram showing how data flows from browser to server',
            'Write a blog post explaining HTTP methods (GET, POST, PUT, DELETE)'
          ]
        },
        {
          id: 'git',
          name: 'Git & GitHub',
          subtopics: ['Version Control Basics', 'Repositories', 'Branching', 'Pull Requests', 'GitHub Flow'],
          resources: [
            { name: 'Git Handbook (GitHub)', url: 'https://guides.github.com/introduction/git-handbook/' },
            { name: 'Learn Git Branching (Interactive)', url: 'https://learngitbranching.js.org/' },
            { name: 'GitHub Flow Guide', url: 'https://guides.github.com/introduction/flow/' }
          ],
          projects: [
            'Create a personal portfolio repository with proper commit messages',
            'Collaborate on an open-source project with pull requests',
            'Set up a repository with branches for feature development',
            'Create a README.md file with markdown formatting for your project'
          ]
        },
        {
          id: 'html',
          name: 'HTML',
          subtopics: ['Semantic HTML', 'Forms & Validation', 'Accessibility', 'SEO Basics', 'Best Practices'],
          resources: [
            { name: 'HTML Basics (MDN)', url: 'https://developer.mozilla.org/en-US/docs/Learn/Getting_started_with_the_web/HTML_basics' },
            { name: 'Web Accessibility (W3C)', url: 'https://www.w3.org/WAI/fundamentals/accessibility-intro/' },
            { name: 'HTML Best Practices', url: 'https://github.com/hail2u/html-best-practices' }
          ],
          projects: [
            'Build a multi-page personal website with semantic HTML',
            'Create an accessible contact form with validation',
            'Build a recipe website with proper heading hierarchy',
            'Develop a resume page with structured data markup'
          ]
        },
        {
          id: 'css',
          name: 'CSS',
          subtopics: ['Layouts (Flexbox, Grid)', 'Responsive Design', 'CSS Variables', 'Animations', 'Preprocessors (Sass/SCSS)'],
          resources: [
            { name: 'CSS Tricks - Complete Guide to Flexbox', url: 'https://css-tricks.com/snippets/css/a-guide-to-flexbox/' },
            { name: 'CSS Grid Garden (Game)', url: 'https://cssgridgarden.com/' },
            { name: 'Responsive Web Design (freeCodeCamp)', url: 'https://www.freecodecamp.org/learn/responsive-web-design/' }
          ],
          projects: [
            'Create a responsive landing page using Flexbox and Grid',
            'Build a CSS-only hamburger menu animation',
            'Design a card component library with hover effects',
            'Recreate a popular website\'s layout (Dribbble, Behance)',
            'Build a dark/light theme toggle using CSS variables'
          ]
        },
        {
          id: 'javascript',
          name: 'JavaScript Fundamentals',
          subtopics: ['Variables & Data Types', 'Functions & Scope', 'DOM Manipulation', 'ES6+ Features', 'Async JavaScript (Promises, Async/Await)', 'Modules'],
          resources: [
            { name: 'JavaScript.info (Modern Tutorial)', url: 'https://javascript.info/' },
            { name: 'Eloquent JavaScript (Book)', url: 'https://eloquentjavascript.net/' },
            { name: 'You Don\'t Know JS (Book Series)', url: 'https://github.com/getify/You-Dont-Know-JS' }
          ],
          projects: [
            'Build a to-do list app with local storage',
            'Create a calculator with advanced operations',
            'Develop a weather app using fetch API',
            'Build an interactive quiz application',
            'Create a Chrome extension for productivity',
            'Make a color palette generator'
          ]
        }
      ]
    },
    {
      id: 'frontend',
      title: 'Frontend Development with React',
      icon: Code,
      color: 'bg-cyan-500',
      description: 'Master modern frontend development',
      topics: [
        {
          id: 'react-basics',
          name: 'React Basics',
          subtopics: ['Components & Props', 'State & Lifecycle', 'Hooks (useState, useEffect)', 'Conditional Rendering', 'Lists & Keys', 'Events'],
          resources: [
            { name: 'React Official Documentation', url: 'https://react.dev' },
            { name: 'React Tutorial (Beta Docs)', url: 'https://react.dev/learn' },
            { name: 'Scrimba - Learn React for Free', url: 'https://scrimba.com/learn/learnreact' }
          ],
          projects: [
            'Build a counter app with increment/decrement buttons',
            'Create a movie search app using OMDB API',
            'Develop a markdown previewer',
            'Build a GitHub profile viewer using GitHub API',
            'Create an expense tracker with categories'
          ]
        },
        {
          id: 'react-advanced',
          name: 'Advanced React',
          subtopics: ['Context API', 'Custom Hooks', 'useReducer', 'useMemo & useCallback', 'React Router', 'Code Splitting & Lazy Loading'],
          resources: [
            { name: 'React Patterns', url: 'https://reactpatterns.com/' },
            { name: 'React Router Documentation', url: 'https://reactrouter.com/' },
            { name: 'Advanced React Patterns (Epic React)', url: 'https://epicreact.dev/' }
          ],
          projects: [
            'Build a multi-page blog with React Router',
            'Create a theme switcher using Context API',
            'Develop a custom useDebounce hook for search',
            'Build a shopping cart with complex state management',
            'Create a dashboard with lazy-loaded components'
          ]
        },
        {
          id: 'state-management',
          name: 'State Management',
          subtopics: ['Redux Toolkit', 'Zustand', 'React Query/TanStack Query', 'Global vs Local State'],
          resources: [
            { name: 'Redux Toolkit Official Docs', url: 'https://redux-toolkit.js.org/' },
            { name: 'Zustand Documentation', url: 'https://github.com/pmndrs/zustand' },
            { name: 'TanStack Query Docs', url: 'https://tanstack.com/query/latest' }
          ],
          projects: [
            'Build an e-commerce store with Redux Toolkit',
            'Create a social media feed with infinite scroll (React Query)',
            'Develop a task management app with Zustand',
            'Build a real-time notification system',
            'Create a collaborative whiteboard app'
          ]
        },
        {
          id: 'styling',
          name: 'Styling in React',
          subtopics: ['CSS Modules', 'Styled Components', 'Tailwind CSS', 'CSS-in-JS'],
          resources: [
            { name: 'Styled Components Documentation', url: 'https://styled-components.com/' },
            { name: 'Tailwind CSS Docs', url: 'https://tailwindcss.com/docs' },
            { name: 'CSS Modules Guide', url: 'https://github.com/css-modules/css-modules' }
          ],
          projects: [
            'Rebuild a popular website UI with Tailwind CSS',
            'Create a component library with Styled Components',
            'Build an admin dashboard with different styling approaches',
            'Design a landing page with animations and transitions',
            'Create a theming system with CSS variables'
          ]
        },
        {
          id: 'typescript',
          name: 'TypeScript',
          subtopics: ['Type Annotations', 'Interfaces & Types', 'Generics', 'TypeScript with React', 'Type Guards'],
          resources: [
            { name: 'TypeScript Handbook', url: 'https://www.typescriptlang.org/docs/handbook/intro.html' },
            { name: 'React TypeScript Cheatsheet', url: 'https://react-typescript-cheatsheet.netlify.app/' },
            { name: 'TypeScript Deep Dive (Book)', url: 'https://basarat.gitbook.io/typescript/' }
          ],
          projects: [
            'Convert a JavaScript React app to TypeScript',
            'Build a type-safe form builder',
            'Create a generic data table component',
            'Develop a strongly-typed API client wrapper',
            'Build a type-safe state machine'
          ]
        },
        {
          id: 'frontend-tools',
          name: 'Build Tools & Package Managers',
          subtopics: ['npm/yarn/pnpm', 'Vite', 'Webpack Basics', 'ESLint & Prettier'],
          resources: [
            { name: 'Vite Documentation', url: 'https://vitejs.dev/' },
            { name: 'npm Documentation', url: 'https://docs.npmjs.com/' },
            { name: 'ESLint Getting Started', url: 'https://eslint.org/docs/latest/use/getting-started' }
          ],
          projects: [
            'Set up a React project with Vite from scratch',
            'Configure custom ESLint rules for your team',
            'Create a custom Webpack configuration',
            'Build a CLI tool to scaffold React components',
            'Set up a monorepo with multiple packages'
          ]
        }
      ]
    },
    {
      id: 'backend',
      title: 'Backend Development',
      icon: Database,
      color: 'bg-green-500',
      description: 'Server-side programming and databases',
      topics: [
        {
          id: 'nodejs',
          name: 'Node.js & Runtime',
          subtopics: ['Node.js Basics', 'NPM Modules', 'File System', 'Event Loop', 'Streams & Buffers'],
          resources: [
            { name: 'Node.js Official Documentation', url: 'https://nodejs.org/en/docs/' },
            { name: 'The Node.js Event Loop', url: 'https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick' },
            { name: 'Node.js Best Practices', url: 'https://github.com/goldbergyoni/nodebestpractices' }
          ],
          projects: [
            'Build a CLI tool for file management',
            'Create a web scraper with Cheerio',
            'Develop a CSV to JSON converter',
            'Build a file upload server with streaming',
            'Create a command-line note-taking app'
          ]
        },
        {
          id: 'express',
          name: 'Express.js',
          subtopics: ['Routing', 'Middleware', 'Request/Response', 'Error Handling', 'REST API Design'],
          resources: [
            { name: 'Express.js Documentation', url: 'https://expressjs.com/' },
            { name: 'REST API Design Best Practices', url: 'https://stackoverflow.blog/2020/03/02/best-practices-for-rest-api-design/' },
            { name: 'Express.js Tutorial (MDN)', url: 'https://developer.mozilla.org/en-US/docs/Learn/Server-side/Express_Nodejs' }
          ],
          projects: [
            'Build a RESTful blog API with CRUD operations',
            'Create a URL shortener service',
            'Develop a contact form backend with email sending',
            'Build a simple analytics API',
            'Create a file upload API with validation'
          ]
        },
        {
          id: 'databases',
          name: 'Databases',
          subtopics: ['SQL (PostgreSQL/MySQL)', 'NoSQL (MongoDB)', 'ORMs (Prisma, Sequelize)', 'Database Design', 'Migrations'],
          resources: [
            { name: 'PostgreSQL Tutorial', url: 'https://www.postgresqltutorial.com/' },
            { name: 'MongoDB University (Free)', url: 'https://university.mongodb.com/' },
            { name: 'Prisma Documentation', url: 'https://www.prisma.io/docs' }
          ],
          projects: [
            'Design a database schema for an e-commerce platform',
            'Build a bookstore API with PostgreSQL and Prisma',
            'Create a social media backend with MongoDB',
            'Develop a task management system with relationships',
            'Build a recipe app with search and filters',
            'Create a user management system with roles'
          ]
        },
        {
          id: 'auth',
          name: 'Authentication & Authorization',
          subtopics: ['JWT', 'OAuth 2.0', 'Session Management', 'Password Hashing (bcrypt)', 'Role-Based Access Control'],
          resources: [
            { name: 'JWT Introduction', url: 'https://jwt.io/introduction' },
            { name: 'OAuth 2.0 Simplified', url: 'https://www.oauth.com/' },
            { name: 'Passport.js Documentation', url: 'http://www.passportjs.org/' }
          ],
          projects: [
            'Build a complete authentication system with JWT',
            'Implement Google/GitHub OAuth login',
            'Create a role-based access control system',
            'Build a password reset flow with email tokens',
            'Develop a multi-tenant application with permissions',
            'Create a two-factor authentication system'
          ]
        },
        {
          id: 'api',
          name: 'API Development',
          subtopics: ['RESTful APIs', 'GraphQL Basics', 'API Documentation (Swagger)', 'Rate Limiting', 'CORS'],
          resources: [
            { name: 'GraphQL Official Tutorial', url: 'https://graphql.org/learn/' },
            { name: 'Swagger/OpenAPI Specification', url: 'https://swagger.io/specification/' },
            { name: 'API Security Best Practices', url: 'https://github.com/shieldfy/API-Security-Checklist' }
          ],
          projects: [
            'Build a GraphQL API for a blog platform',
            'Create comprehensive API documentation with Swagger',
            'Implement rate limiting for an API',
            'Build a public API with API key authentication',
            'Create a webhook system for third-party integrations',
            'Develop a REST API versioning strategy'
          ]
        }
      ]
    },
    {
      id: 'fullstack',
      title: 'Full-Stack Integration',
      icon: Globe,
      color: 'bg-purple-500',
      description: 'Connect frontend and backend',
      topics: [
        {
          id: 'integration',
          name: 'Frontend-Backend Integration',
          subtopics: ['Fetch API & Axios', 'Error Handling', 'Loading States', 'Environment Variables', 'Proxy Configuration'],
          resources: [
            { name: 'Axios Documentation', url: 'https://axios-http.com/docs/intro' },
            { name: 'React Query Tutorial', url: 'https://tanstack.com/query/latest/docs/framework/react/overview' },
            { name: 'Environment Variables in React', url: 'https://create-react-app.dev/docs/adding-custom-environment-variables/' }
          ],
          projects: [
            'Build a full-stack CRUD application (Task Manager)',
            'Create a real-time chat application',
            'Develop a blog platform with comments',
            'Build an e-commerce store with cart and checkout',
            'Create a job board with search and filters',
            'Develop a social media clone (Twitter/Instagram)'
          ]
        },
        {
          id: 'nextjs',
          name: 'Next.js (Optional)',
          subtopics: ['Server Components', 'App Router', 'API Routes', 'Server Actions', 'Static & Dynamic Rendering', 'Middleware'],
          resources: [
            { name: 'Next.js Official Documentation', url: 'https://nextjs.org/docs' },
            { name: 'Next.js Learn Course', url: 'https://nextjs.org/learn' },
            { name: 'Next.js App Router Guide', url: 'https://nextjs.org/docs/app' }
          ],
          projects: [
            'Build a full-stack blog with Next.js',
            'Create a portfolio website with SSG',
            'Develop a dashboard with server components',
            'Build an e-commerce site with ISR',
            'Create a documentation site with MDX',
            'Develop a multi-language website with i18n'
          ]
        },
        {
          id: 'realtime',
          name: 'Real-time Communication',
          subtopics: ['WebSockets', 'Socket.io', 'Server-Sent Events'],
          resources: [
            { name: 'Socket.io Documentation', url: 'https://socket.io/docs/v4/' },
            { name: 'WebSocket API (MDN)', url: 'https://developer.mozilla.org/en-US/docs/Web/API/WebSocket' },
            { name: 'Real-time Web Applications', url: 'https://www.pubnub.com/guides/websockets/' }
          ],
          projects: [
            'Build a real-time collaborative whiteboard',
            'Create a live multiplayer game (Tic-Tac-Toe, Chess)',
            'Develop a live chat application with rooms',
            'Build a real-time stock price tracker',
            'Create a collaborative code editor',
            'Develop a live notification system'
          ]
        },
        {
          id: 'file-handling',
          name: 'File Upload & Storage',
          subtopics: ['Multer', 'Cloud Storage (AWS S3, Cloudinary)', 'Image Processing'],
          resources: [
            { name: 'Multer Documentation', url: 'https://github.com/expressjs/multer' },
            { name: 'Cloudinary Documentation', url: 'https://cloudinary.com/documentation' },
            { name: 'AWS S3 Tutorial', url: 'https://docs.aws.amazon.com/s3/' }
          ],
          projects: [
            'Build an image upload and gallery app',
            'Create a document management system',
            'Develop a profile picture upload with cropping',
            'Build a video upload platform with previews',
            'Create a file sharing service with expiration',
            'Develop an image processing API (resize, filters)'
          ]
        }
      ]
    },
    {
      id: 'advanced',
      title: 'Advanced Topics',
      icon: Rocket,
      color: 'bg-orange-500',
      description: 'Production-ready skills',
      topics: [
        {
          id: 'testing',
          name: 'Testing',
          subtopics: ['Unit Testing (Jest, Vitest)', 'React Testing Library', 'E2E Testing (Playwright, Cypress)', 'API Testing'],
          resources: [
            { name: 'Jest Documentation', url: 'https://jestjs.io/docs/getting-started' },
            { name: 'React Testing Library', url: 'https://testing-library.com/docs/react-testing-library/intro/' },
            { name: 'Playwright Documentation', url: 'https://playwright.dev/' }
          ],
          projects: [
            'Write comprehensive tests for a React component library',
            'Create E2E tests for an e-commerce checkout flow',
            'Build a TDD (Test-Driven Development) todo app',
            'Set up integration tests for an API',
            'Create snapshot tests for UI components',
            'Develop a testing strategy document'
          ]
        },
        {
          id: 'security',
          name: 'Security',
          subtopics: ['HTTPS', 'XSS & CSRF Protection', 'SQL Injection Prevention', 'Security Headers', 'Input Validation'],
          resources: [
            { name: 'OWASP Top 10', url: 'https://owasp.org/www-project-top-ten/' },
            { name: 'Web Security Academy', url: 'https://portswigger.net/web-security' },
            { name: 'Helmet.js Documentation', url: 'https://helmetjs.github.io/' }
          ],
          projects: [
            'Audit an existing application for security vulnerabilities',
            'Implement comprehensive input validation',
            'Add security headers to an Express app',
            'Create a secure authentication flow',
            'Build a security checklist for deployment',
            'Develop a rate-limiting strategy'
          ]
        },
        {
          id: 'performance',
          name: 'Performance Optimization',
          subtopics: ['Code Splitting', 'Lazy Loading', 'Caching Strategies', 'Database Indexing', 'CDN', 'Lighthouse Optimization'],
          resources: [
            { name: 'Web Performance (MDN)', url: 'https://developer.mozilla.org/en-US/docs/Web/Performance' },
            { name: 'React Performance Optimization', url: 'https://react.dev/learn/render-and-commit' },
            { name: 'Database Indexing Explained', url: 'https://use-the-index-luke.com/' }
          ],
          projects: [
            'Optimize a slow React application (reduce bundle size)',
            'Implement image lazy loading and optimization',
            'Add database indexes to improve query performance',
            'Set up Redis caching for an API',
            'Achieve 90+ Lighthouse score on a web app',
            'Create a performance monitoring dashboard'
          ]
        },
        {
          id: 'deployment',
          name: 'Deployment & DevOps',
          subtopics: ['Docker Basics', 'CI/CD (GitHub Actions)', 'Vercel/Netlify', 'Linux Basics', 'Environment Management'],
          resources: [
            { name: 'Docker Getting Started', url: 'https://docs.docker.com/get-started/' },
            { name: 'GitHub Actions Documentation', url: 'https://docs.github.com/en/actions' },
            { name: 'Vercel Documentation', url: 'https://vercel.com/docs' }
          ],
          projects: [
            'Containerize a full-stack application with Docker',
            'Set up CI/CD pipeline with automated tests',
            'Deploy a React app to Vercel/Netlify',
            'Create a production deployment checklist',
            'Set up automated deployments on push to main',
            'Deploy a Node.js API to a cloud provider (AWS, DigitalOcean)'
          ]
        },
        {
          id: 'monitoring',
          name: 'Monitoring & Logging',
          subtopics: ['Error Tracking (Sentry)', 'Analytics', 'Application Monitoring', 'Log Management'],
          resources: [
            { name: 'Sentry Documentation', url: 'https://docs.sentry.io/' },
            { name: 'Winston Logger', url: 'https://github.com/winstonjs/winston' },
            { name: 'Application Monitoring Guide', url: 'https://www.datadoghq.com/knowledge-center/application-monitoring/' }
          ],
          projects: [
            'Integrate error tracking into an application',
            'Set up structured logging for a Node.js app',
            'Create custom analytics events',
            'Build an admin dashboard with app metrics',
            'Implement health check endpoints',
            'Set up alerts for critical errors'
          ]
        }
      ]
    }
  ];

  useEffect(() => {
    const savedProgress = localStorage.getItem('roadmapProgress');
    if (savedProgress) {
      setProgress(JSON.parse(savedProgress));
    }
    const savedSections = localStorage.getItem('expandedSections');
    if (savedSections) {
      setExpandedSections(JSON.parse(savedSections));
    } else {
      const initialExpanded = {};
      roadmapData.forEach(section => {
        initialExpanded[section.id] = true;
      });
      setExpandedSections(initialExpanded);
    }
  }, []);

  const toggleItem = (itemId) => {
    const newProgress = { ...progress, [itemId]: !progress[itemId] };
    setProgress(newProgress);
    localStorage.setItem('roadmapProgress', JSON.stringify(newProgress));
  };

  const toggleSection = (sectionId) => {
    const newExpanded = { ...expandedSections, [sectionId]: !expandedSections[sectionId] };
    setExpandedSections(newExpanded);
    localStorage.setItem('expandedSections', JSON.stringify(newExpanded));
  };

  const toggleTopic = (topicId) => {
    const newExpanded = { ...expandedTopics, [topicId]: !expandedTopics[topicId] };
    setExpandedTopics(newExpanded);
  };

  const calculateProgress = () => {
    let total = 0;
    let completed = 0;
    roadmapData.forEach(section => {
      section.topics.forEach(topic => {
        topic.subtopics.forEach(subtopic => {
          total++;
          if (progress[`${topic.id}-${subtopic}`]) completed++;
        });
      });
    });
    return total > 0 ? Math.round((completed / total) * 100) : 0;
  };

  const getSectionProgress = (section) => {
    let total = 0;
    let completed = 0;
    section.topics.forEach(topic => {
      topic.subtopics.forEach(subtopic => {
        total++;
        if (progress[`${topic.id}-${subtopic}`]) completed++;
      });
    });
    return { completed, total };
  };

  const overallProgress = calculateProgress();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white p-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Full-Stack React Developer Roadmap
          </h1>
          <p className="text-slate-300 mb-6">Your comprehensive guide to becoming a full-stack developer with React.js</p>
          
          <div className="bg-slate-800/50 rounded-lg p-6 max-w-2xl mx-auto border border-slate-700">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-slate-300">Overall Progress</span>
              <span className="text-2xl font-bold text-blue-400">{overallProgress}%</span>
            </div>
            <div className="w-full bg-slate-700 rounded-full h-3 overflow-hidden">
              <div 
                className="bg-gradient-to-r from-blue-500 to-purple-500 h-full transition-all duration-500 rounded-full"
                style={{ width: `${overallProgress}%` }}
              />
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {roadmapData.map((section) => {
            const { completed, total } = getSectionProgress(section);
            const sectionProgress = total > 0 ? Math.round((completed / total) * 100) : 0;
            const Icon = section.icon;
            
            return (
              <div key={section.id} className="bg-slate-800/50 rounded-lg border border-slate-700 overflow-hidden">
                <button
                  onClick={() => toggleSection(section.id)}
                  className="w-full p-5 flex items-center justify-between hover:bg-slate-700/30 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className={`${section.color} p-3 rounded-lg`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="text-left">
                      <h2 className="text-xl font-bold">{section.title}</h2>
                      <p className="text-sm text-slate-400">{section.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className="text-sm font-medium text-slate-300">{completed}/{total}</div>
                      <div className="text-xs text-slate-500">{sectionProgress}%</div>
                    </div>
                    {expandedSections[section.id] ? 
                      <ChevronDown className="w-5 h-5 text-slate-400" /> : 
                      <ChevronRight className="w-5 h-5 text-slate-400" />
                    }
                  </div>
                </button>

                {expandedSections[section.id] && (
                  <div className="p-5 pt-0 space-y-4">
                    {section.topics.map((topic) => (
                      <div key={topic.id} className="bg-slate-900/50 rounded-lg border border-slate-700/50">
                        <div className="p-4">
                          <div className="flex items-center justify-between mb-3">
                            <h3 className="font-semibold text-lg text-blue-300">{topic.name}</h3>
                            <button
                              onClick={() => toggleTopic(topic.id)}
                              className="text-slate-400 hover:text-slate-200 transition-colors"
                            >
                              {expandedTopics[topic.id] ? (
                                <ChevronDown className="w-5 h-5" />
                              ) : (
                                <ChevronRight className="w-5 h-5" />
                              )}
                            </button>
                          </div>
                          
                          <div className="space-y-2 mb-4">
                            {topic.subtopics.map((subtopic) => {
                              const itemId = `${topic.id}-${subtopic}`;
                              const isCompleted = progress[itemId];
                              
                              return (
                                <button
                                  key={itemId}
                                  onClick={() => toggleItem(itemId)}
                                  className="w-full flex items-center gap-3 p-2 rounded hover:bg-slate-800/50 transition-colors text-left group"
                                >
                                  {isCompleted ? (
                                    <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0" />
                                  ) : (
                                    <Circle className="w-5 h-5 text-slate-600 group-hover:text-slate-500 flex-shrink-0" />
                                  )}
                                  <span className={`text-sm ${isCompleted ? 'text-slate-400 line-through' : 'text-slate-200'}`}>
                                    {subtopic}
                                  </span>
                                </button>
                              );
                            })}
                          </div>

                          {expandedTopics[topic.id] && (
                            <div className="mt-4 space-y-4 pt-4 border-t border-slate-700/50">
                              {/* Resources */}
                              <div>
                                <div className="flex items-center gap-2 mb-2">
                                  <BookOpen className="w-4 h-4 text-blue-400" />
                                  <h4 className="text-sm font-semibold text-slate-300">Resources</h4>
                                </div>
                                <div className="space-y-1.5">
                                  {topic.resources.map((resource, idx) => (
                                    <a
                                      key={idx}
                                      href={resource.url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 transition-colors group/link"
                                    >
                                      <ExternalLink className="w-3.5 h-3.5 flex-shrink-0" />
                                      <span className="group-hover/link:underline">{resource.name}</span>
                                    </a>
                                  ))}
                                </div>
                              </div>

                              {/* Projects */}
                              <div>
                                <div className="flex items-center gap-2 mb-2">
                                  <Lightbulb className="w-4 h-4 text-yellow-400" />
                                  <h4 className="text-sm font-semibold text-slate-300">Project Ideas</h4>
                                </div>
                                <ul className="space-y-1.5">
                                  {topic.projects.map((project, idx) => (
                                    <li key={idx} className="text-sm text-slate-400 flex items-start gap-2">
                                      <span className="text-yellow-400 mt-1">→</span>
                                      <span>{project}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-8 bg-gradient-to-r from-blue-900/30 to-purple-900/30 rounded-lg p-6 border border-blue-500/30">
          <div className="flex items-start gap-3">
            <Award className="w-6 h-6 text-yellow-400 flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-semibold text-lg mb-2">Tips for Success</h3>
              <ul className="space-y-1 text-sm text-slate-300">
                <li>• Build projects as you learn each topic</li>
                <li>• Focus on understanding concepts, not just syntax</li>
                <li>• Join developer communities and ask questions</li>
                <li>• Contribute to open source projects</li>
                <li>• Keep your GitHub active with regular commits</li>
                <li>• Visit roadmap.sh for detailed learning paths</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FullStackRoadmap;