
import { config } from 'dotenv';
config();

import '@/ai/flows/analyze-sales-trends.ts';
import '@/ai/flows/generate-product-description.ts';
import '@/ai/flows/suggest-reorder-quantity.ts';
import '@/ai/flows/admin-assistant.ts';
import '@/ai/flows/client-assistant.ts';
