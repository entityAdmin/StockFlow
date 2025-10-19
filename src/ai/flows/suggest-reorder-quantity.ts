'use server';
/**
 * @fileOverview This file defines a Genkit flow for suggesting reorder quantities based on current stock, sales trends, and lead times.
 *
 * - suggestReorderQuantity - A function that suggests reorder quantities.
 * - SuggestReorderQuantityInput - The input type for the suggestReorderQuantity function.
 * - SuggestReorderQuantityOutput - The return type for the suggestReorderQuantity function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestReorderQuantityInputSchema = z.object({
  currentStock: z.number().describe('The current stock level of the product.'),
  averageDailySales: z.number().describe('The average daily sales of the product.'),
  leadTimeDays: z.number().describe('The lead time in days for reordering the product.'),
  safetyStockDays: z
    .number()
    .optional()
    .describe('The number of days of safety stock to maintain (optional).'),
  recentSalesData: z
    .array(z.number())
    .optional()
    .describe('Array of recent sales data for trend analysis (optional).'),
});
export type SuggestReorderQuantityInput = z.infer<typeof SuggestReorderQuantityInputSchema>;

const SuggestReorderQuantityOutputSchema = z.object({
  reorderQuantity: z
    .number()
    .describe('The suggested reorder quantity to minimize stockouts and overstocking.'),
  reasoning: z
    .string()
    .describe('The detailed reasoning behind the suggested reorder quantity.'),
});
export type SuggestReorderQuantityOutput = z.infer<typeof SuggestReorderQuantityOutputSchema>;

export async function suggestReorderQuantity(
  input: SuggestReorderQuantityInput
): Promise<SuggestReorderQuantityOutput> {
  return suggestReorderQuantityFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestReorderQuantityPrompt',
  input: {schema: SuggestReorderQuantityInputSchema},
  output: {schema: SuggestReorderQuantityOutputSchema},
  prompt: `You are an expert inventory manager. Based on the current stock level, average daily sales, lead time, and safety stock days, suggest an optimal reorder quantity. Provide detailed reasoning for your suggestion. If available, take into account recent sales data for trend analysis.

Current Stock: {{{currentStock}}}
Average Daily Sales: {{{averageDailySales}}}
Lead Time (Days): {{{leadTimeDays}}}
Safety Stock (Days, optional): {{{safetyStockDays}}}
Recent Sales Data (optional): {{{recentSalesData}}}

Consider the following factors:
- Maintaining sufficient stock to meet demand during the lead time.
- Minimizing the risk of stockouts.
- Avoiding excessive inventory holding costs.
- Adapting to potential sales trends based on recent sales data.

Reorder Quantity:`,
});

const suggestReorderQuantityFlow = ai.defineFlow(
  {
    name: 'suggestReorderQuantityFlow',
    inputSchema: SuggestReorderQuantityInputSchema,
    outputSchema: SuggestReorderQuantityOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
