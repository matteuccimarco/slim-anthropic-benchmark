/**
 * Sales Dataset Generator
 *
 * Generates a realistic enterprise sales dataset for benchmarking.
 * The data structure is designed to showcase SLIM's efficiency:
 * - Multiple records with identical keys (table format optimization)
 * - Mix of data types (strings, numbers, booleans, dates)
 * - Realistic field names and values
 */

import { writeFileSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

// Configuration
const RECORD_COUNT = 100;

// Reference data for realistic generation
const REGIONS = [
  'North America', 'Europe', 'Asia Pacific', 'Latin America',
  'Middle East', 'Africa', 'Eastern Europe', 'Southeast Asia'
];

const COUNTRIES = {
  'North America': ['United States', 'Canada', 'Mexico'],
  'Europe': ['Germany', 'France', 'United Kingdom', 'Italy', 'Spain'],
  'Asia Pacific': ['Japan', 'Australia', 'South Korea', 'Singapore'],
  'Latin America': ['Brazil', 'Argentina', 'Chile', 'Colombia'],
  'Middle East': ['UAE', 'Saudi Arabia', 'Israel', 'Qatar'],
  'Africa': ['South Africa', 'Nigeria', 'Kenya', 'Egypt'],
  'Eastern Europe': ['Poland', 'Czech Republic', 'Romania', 'Hungary'],
  'Southeast Asia': ['Thailand', 'Vietnam', 'Indonesia', 'Philippines']
};

const PRODUCTS = [
  { name: 'Enterprise Suite', category: 'Software', basePrice: 15000 },
  { name: 'Cloud Platform', category: 'Infrastructure', basePrice: 8500 },
  { name: 'Analytics Pro', category: 'Analytics', basePrice: 4200 },
  { name: 'Security Shield', category: 'Security', basePrice: 6800 },
  { name: 'DevOps Toolkit', category: 'Development', basePrice: 3200 },
  { name: 'Data Warehouse', category: 'Data', basePrice: 12000 },
  { name: 'API Gateway', category: 'Infrastructure', basePrice: 5500 },
  { name: 'ML Pipeline', category: 'AI/ML', basePrice: 9800 },
  { name: 'Monitoring Suite', category: 'Operations', basePrice: 2800 },
  { name: 'Collaboration Hub', category: 'Productivity', basePrice: 1500 }
];

const SALES_REPS = [
  'James Wilson', 'Sarah Chen', 'Michael Brown', 'Emily Davis',
  'David Kim', 'Lisa Anderson', 'Robert Taylor', 'Jennifer Martinez',
  'William Johnson', 'Amanda Thompson', 'Christopher Lee', 'Jessica Garcia'
];

const DEAL_STAGES = ['Closed Won', 'Closed Lost', 'Negotiation', 'Proposal', 'Discovery'];

/**
 * Generate a random integer between min and max (inclusive)
 */
function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Pick a random element from an array
 */
function randomPick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]!;
}

/**
 * Generate a random date within the last 12 months
 */
function randomDate(): string {
  const now = new Date();
  const daysAgo = randomInt(1, 365);
  const date = new Date(now.getTime() - daysAgo * 24 * 60 * 60 * 1000);
  return date.toISOString().split('T')[0]!;
}

/**
 * Generate a single sales record
 */
function generateSalesRecord(id: number): SalesRecord {
  const region = randomPick(REGIONS);
  const country = randomPick(COUNTRIES[region as keyof typeof COUNTRIES]);
  const product = randomPick(PRODUCTS);
  const stage = randomPick(DEAL_STAGES);
  const isWon = stage === 'Closed Won';
  const isLost = stage === 'Closed Lost';

  // Calculate revenue with some variance
  const quantity = randomInt(1, 50);
  const discount = randomInt(0, 25) / 100;
  const baseRevenue = product.basePrice * quantity;
  const revenue = isWon ? Math.round(baseRevenue * (1 - discount)) : 0;

  return {
    id: `DEAL-${String(id).padStart(5, '0')}`,
    region,
    country,
    productName: product.name,
    productCategory: product.category,
    quantity,
    unitPrice: product.basePrice,
    discount: Math.round(discount * 100),
    revenue,
    salesRep: randomPick(SALES_REPS),
    dealStage: stage,
    isWon,
    isClosed: isWon || isLost,
    closeDate: randomDate(),
    daysInPipeline: randomInt(7, 180),
    leadSource: randomPick(['Inbound', 'Outbound', 'Partner', 'Referral', 'Event']),
    competitorPresent: Math.random() > 0.6,
    renewalProbability: isWon ? randomInt(70, 99) : 0
  };
}

/**
 * Sales record interface
 */
interface SalesRecord {
  id: string;
  region: string;
  country: string;
  productName: string;
  productCategory: string;
  quantity: number;
  unitPrice: number;
  discount: number;
  revenue: number;
  salesRep: string;
  dealStage: string;
  isWon: boolean;
  isClosed: boolean;
  closeDate: string;
  daysInPipeline: number;
  leadSource: string;
  competitorPresent: boolean;
  renewalProbability: number;
}

/**
 * Main generation function
 */
function generateDataset(): SalesRecord[] {
  const records: SalesRecord[] = [];

  for (let i = 1; i <= RECORD_COUNT; i++) {
    records.push(generateSalesRecord(i));
  }

  return records;
}

// Generate and save
const dataset = generateDataset();
const outputPath = join(__dirname, '..', 'data', 'sales-dataset.json');

writeFileSync(outputPath, JSON.stringify(dataset, null, 2));

console.log(`✓ Generated ${RECORD_COUNT} sales records`);
console.log(`✓ Saved to: ${outputPath}`);
console.log(`✓ File size: ${(JSON.stringify(dataset).length / 1024).toFixed(2)} KB`);

// Also export for programmatic use
export { generateDataset, type SalesRecord };
