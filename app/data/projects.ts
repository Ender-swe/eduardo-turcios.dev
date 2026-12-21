/**
 * @copyright 2026 Eduardo Turcios. All rights reserved.
 * Unauthorized use, reproduction, or distribution of this file is strictly prohibited.
 */
export interface Project {
  slug: string;
  name: string;
  description: string;
  tech: string[];
  bullets: string[];
  image?: string;
  website?: string;
  repository?: string;
}

export const portfolioRepository = 'https://github.com/Ender-swe/eduardo-turcios.dev';

export const projects: Project[] = [
  {
    slug: 'melloclean',
    name: 'MelloClean',
    description:
      'A booking platform where customers schedule cleanings and managers assign crews to each location.',
    image: '/images/melloclean.webp',
    website: 'https://melloclean.com/',
    repository: 'https://github.com/Permello/melloclean.com',
    tech: ['React', 'TypeScript', 'C# / .NET', 'Azure', 'Docker', 'Nginx', 'Appwrite'],
    bullets: [
      'I built the customer booking flow and the dashboard that managers use to assign work. Both interfaces use React, with Appwrite handling sign-in and account management.',
      'I designed the database models and REST endpoints in C# and .NET, including input validation and consistent responses for the frontend.',
      'I organized the frontend and backend in one repository and deployed them to Azure. Multi-stage Docker builds keep production images small, and Nginx routes requests between the website, dashboard, and API.',
    ],
  },
  {
    slug: 'cueia',
    name: 'Cueia.io',
    description:
      'A personal workspace in development for delegating tasks to an AI assistant and reviewing the results.',
    image: '/images/cueia.webp',
    repository: 'https://github.com/Ender-swe/cueia.io',
    tech: ['React', 'Go', 'PostgreSQL', 'TypeScript', 'Clerk', 'Docker'],
    bullets: [
      'Users sign in with Clerk to open a private sample workspace. The React dashboard lets them browse files, preview PDFs, and check tasks.',
      'The Go API stores workspace records in PostgreSQL so users can pick up where they left off after a server restart.',
      'One planned workflow lets users ask the assistant to fill out a PDF from an email, then review the attachment and approve the reply before it goes out.',
    ],
  },
  {
    slug: 'uber-dapp',
    name: 'Uber Dapp',
    description:
      'A rideshare app that connects riders and drivers in real time and accepts cryptocurrency payments.',
    image: '/images/uber-dapp.webp',
    repository: 'https://github.com/Ender-swe/uber-dapp',
    tech: ['React', 'Solidity', 'Socket.IO', 'Chakra UI', 'Express', 'Sequelize', 'Firebase'],
    bullets: [
      'I worked on a four-person team to build a rideshare app that uses Solidity smart contracts for payments.',
      'I built the responsive interface in React and Chakra UI so riders and drivers could use it on a phone.',
      'I used Socket.IO for live communication between riders and drivers, with Express, Sequelize, and Firebase supporting the backend.',
    ],
  },
  {
    slug: 'grace-shopper-lime',
    name: 'Grace Shopper Lime',
    description: 'An online storefront with a persistent cart, PayPal checkout, and order history.',
    image: '/images/grace-shopper-lime.webp',
    repository: 'https://github.com/Ender-swe/lime-grace-shopper',
    tech: ['React', 'Node.js', 'PayPal', 'Material UI', 'Express', 'Sequelize', 'JWT'],
    bullets: [
      'I built the storefront with React and Material UI and connected it to an Express API backed by Sequelize.',
      'I implemented email and password sign-in with JSON Web Tokens to control access to customer accounts.',
      'I integrated the PayPal API for checkout and order history so customers could pay and look up previous orders.',
    ],
  },
  {
    slug: 'heartbeat-detector',
    name: 'Heartbeat Detector',
    description: 'A distributed service that monitors whether network nodes are still responding.',
    tech: ['Go', 'gRPC', 'Protocol Buffers'],
    bullets: [
      'Goroutines run health checks concurrently and send their results through Go channels.',
      'Protocol Buffers define the service contract. A gRPC stream carries status changes to clients.',
    ],
  },
  {
    slug: 'portfolio-site',
    name: 'Portfolio Site',
    description: 'The design and engineering behind this portfolio.',
    repository: portfolioRepository,
    tech: ['React 19', 'React Router 7', 'TypeScript', 'Tailwind CSS', 'Vite'],
    bullets: [],
  },
  {
    slug: 'easy-go-list',
    name: 'Easy Go List',
    description: 'A shared task list that keeps collaborators in sync as they make changes.',
    tech: ['Firebase', 'React', 'Express', 'Sequelize', 'Chakra UI'],
    bullets: [
      'Firebase synchronizes edits across connected clients in real time.',
      'The responsive interface uses React and Chakra UI. Express and Sequelize power the REST API.',
    ],
  },
];
