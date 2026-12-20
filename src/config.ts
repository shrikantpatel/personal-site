// Edit these to make the site yours.
export const SITE = {
  name: 'Shrikant Patel',
  title: 'Shrikant Patel',
  description: 'Personal site of Shrikant Patel: projects, writing, and more.',
  // Your GitHub username. Public repos are pulled in at build time for the Projects page.
  githubUsername: 'shrikantpatel',
  linkedin: 'https://www.linkedin.com/in/shrikantpatel/',
  email: '',
};

export const NAV = [
  { href: '/', label: 'Home' },
  { href: '/projects/', label: 'Projects' },
  { href: '/blog/', label: 'Blog' },
  { href: '/about/', label: 'About' },
];

// Extra search terms for repos, keyed by repo name. Add a term here to make a repo findable by topic.
export const PROJECT_TAGS: Record<string, string[]> = {
  'engg_loop': ['python'],
  'dataflow-example': ['java'],
  'java-general': ['java', 'springboot'],
  'python': ['python'],
  'adk_stock_market_analyst': ['python', 'ai', 'agents'],
  'mcp_server_demo_app': ['java', 'springboot', 'ai', 'mcp'],
  'newsletter_crew': ['python', 'ai', 'agents'],
  'grpc-example-server': ['java', 'grpc'],
  'springboot-wfs': ['java', 'springboot', 'geospatial', 'wfs'],
  'shri-geospatial': ['java', 'geospatial'],
  'cucumber-karate': ['java', 'testing'],
  'helm': ['helm', 'kubernetes'],
  'Java9': ['java'],
  'kafka_offset_reset': ['java', 'springboot', 'kafka'],
  'Glassware_HelloWorld': ['java'],
  'Glassware_Project2': ['java'],
  'nodejs-sample': ['javascript', 'nodejs'],
  'nodejs_express_mysql': ['javascript', 'nodejs', 'mysql'],
};

