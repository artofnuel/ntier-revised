const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('Missing Supabase environment variables');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

const PROJECTS = [
  {
    title: 'Careinformatics Integration',
    slug: 'careinformatics-integration',
    domain: 'Healthcare Innovation',
    summary: 'Streamlining clinical data workflows for multi-state health systems.',
    description: '# Progress at Scale\n\nN-Tier partnered with a major regional provider to bridge the gap between legacy EHR systems and modern analytics endpoints.',
    status: 'published',
    featured: true,
    display_order: 1
  },
  {
    title: 'SourceLab Health Registry',
    slug: 'sourcelab-health-registry',
    domain: 'Public Health Systems',
    summary: 'A secure, distributed research network for longitudinal cohort studies.',
    description: '# Distributed Research\n\nBuilding the infrastructure for the next generation of public health research.',
    status: 'published',
    featured: true,
    display_order: 2
  },
  {
    title: 'Managed Computing Platform',
    slug: 'managed-computing-platform',
    domain: 'Managed Computing',
    summary: 'High-performance cloud orchestration for pharmaceutical research workloads.',
    description: '# Cloud Precision\n\nOptimizing compute costs while increasing throughput for bio-simulation benchmarks.',
    status: 'published',
    featured: false,
    display_order: 3
  },
  {
    title: 'Agricultural Data Lake',
    slug: 'agricultural-data-lake',
    domain: 'Agricultural Tech',
    summary: 'Modernizing supply chain visibility through geospatial AI and sensor networks.',
    description: '# Supply Chain Visibility\n\nFrom soil to silver, ensuring transparency in global agricultural logistics.',
    status: 'published',
    featured: false,
    display_order: 4
  }
];

const INSIGHTS = [
  {
    title: 'The Shift Toward Federated Research',
    slug: 'shift-toward-federated-research',
    category: 'Public Health',
    excerpt: 'How decentralized data models are solving privacy constraints in clinical trials.',
    body: '# Privacy-First Innovation\n\nDecentralization is no longer a luxury; it is a regulatory necessity.',
    status: 'published',
    published_at: new Date().toISOString()
  },
  {
    title: 'Precision in Bioinformatics',
    slug: 'precision-in-bioinformatics',
    category: 'Life Sciences',
    excerpt: 'Algorithmic breakthroughs in protein folding and their implications for drug discovery.',
    body: '# The New Frontier\n\nComputational biology is moving from estimation to simulation.',
    status: 'published',
    published_at: new Date().toISOString()
  },
  {
    title: 'Designing for Clinical Resilience',
    slug: 'designing-for-clinical-resilience',
    category: 'Healthcare',
    excerpt: 'Why user experience is the primary bottleneck in digital health adoption.',
    body: '# The Experience Gap\n\nIf the tool is hard to use, the data is hard to trust.',
    status: 'draft'
  }
];

async function seed() {
  console.log('Seeding n-Tier database...');

  // Projects
  const { error: projectError } = await supabase.from('projects').upsert(PROJECTS, { onConflict: 'slug' });
  if (projectError) console.error('Project seed error:', projectError);
  else console.log('Projects seeded successfully');

  // Insights
  const { error: insightError } = await supabase.from('insights').upsert(INSIGHTS, { onConflict: 'slug' });
  if (insightError) console.error('Insight seed error:', insightError);
  else console.log('Insights seeded successfully');

  console.log('Seeding complete.');
}

seed();
