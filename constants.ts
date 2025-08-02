
import { Question, ProjectBrief } from './types';

export const INITIAL_BRIEF: ProjectBrief = {
  projectCategory: [],
  projectGoals: '',
  successMetrics: '',
  timeline: '',
  budget: '',
  targetAudience: '',
  competitors: '',
  platform: '',
  integrations: '',
  hostingSecurity: '',
  brandGuidelines: '',
  designInspirations: '',
  contentNeeds: '',
  marketingNeeds: '',
};

export const QUESTIONNAIRE: Question[] = [
  {
    id: 'projectCategory',
    text: "Welcome to Godigi Agency! Let's start your project brief. What type of project are you looking for? You can select multiple options.",
    type: 'multiple-choice',
    options: [
      'Website Design & Development',
      'E-commerce Solutions',
      'Mobile Applications',
      'Branding & Digital Marketing',
      'SEO & Digital Strategy',
      'Custom Software Development',
      'Maintenance & Support Packages',
    ],
  },
  {
    id: 'projectGoals',
    text: 'Great! What are the main goals and objectives for this project? What problem are you trying to solve?',
    type: 'text',
  },
  {
    id: 'successMetrics',
    text: 'How will we measure success? What are the key performance indicators (KPIs) you have in mind?',
    type: 'text',
  },
  {
    id: 'timeline',
    text: 'What is your ideal timeline for this project?',
    type: 'text',
  },
  {
    id: 'budget',
    text: 'What is your approximate budget range for this project?',
    type: 'budget',
    options: ['$1k - $5k', '$5k - $15k', '$15k - $30k', '$30k+', "Let's discuss"],
  },
  {
    id: 'targetAudience',
    text: 'Can you describe your target audience? Think about their demographics, needs, and online behavior.',
    type: 'text',
  },
  {
    id: 'competitors',
    text: 'Who are your main competitors, and what do you admire or dislike about their online presence?',
    type: 'text',
  },
  {
    id: 'platform',
    text: 'Do you have any platform preferences? (e.g., WordPress, Shopify, custom build, iOS/Android)',
    type: 'text',
  },
  {
    id: 'integrations',
    text: 'Are there any specific integrations required? (e.g., CRM, payment gateways, analytics tools)',
    type: 'text',
  },
  {
    id: 'hostingSecurity',
    text: 'Let\'s talk about technical needs. Do you have any specific requirements for hosting, security, or performance?',
    type: 'text',
  },
  {
    id: 'brandGuidelines',
    text: 'Do you have existing brand guidelines, logos, or color palettes we should adhere to?',
    type: 'single-choice',
    options: ['Yes, we have a full style guide', 'We have some assets (logo, colors)', 'No, we need help with branding'],
  },
  {
    id: 'designInspirations',
    text: 'Are there any websites, apps, or designs that you find inspiring? Please share some links if you have them.',
    type: 'text',
  },
  {
    id: 'contentNeeds',
    text: 'Will you be providing the content (text, images, videos), or do you need our help with content creation?',
    type: 'single-choice',
    options: ['We will provide all content', 'We need some help with content', 'We need a full content strategy and creation'],
  },
  {
    id: 'marketingNeeds',
    text: 'Finally, what are your needs regarding SEO, social media, or digital marketing for this project?',
    type: 'text',
  },
];
