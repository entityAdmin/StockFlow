'use server';

/**
 * @fileOverview An AI agent for analyzing sales trends from historical data.
 *
 * - analyzeSalesTrends - A function that analyzes sales trends to provide insights for inventory and promotion decisions.
 * - AnalyzeSalesTrendsInput - The input type for the analyzeSalesTrends function.
 * - AnalyzeSalesTrendsOutput - The return type for the analyzeSalesTrends function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeSalesTrendsInputSchema = z.object({
  salesData: z.string().describe('Historical sales data in JSON format.'),
  startDate: z.string().describe('The start date for the analysis (YYYY-MM-DD).'),
  endDate: z.string().describe('The end date for the analysis (YYYY-MM-DD).'),
});
export type AnalyzeSalesTrendsInput = z.infer<typeof AnalyzeSalesTrendsInputSchema>;

const AnalyzeSalesTrendsOutputSchema = z.object({
  summary: z.string().describe('A summary of the sales trends identified.'),
  keyInsights: z.array(z.string()).describe('Key insights and recommendations based on the analysis.'),
});
export type AnalyzeSalesTrendsOutput = z.infer<typeof AnalyzeSalesTrendsOutputSchema>;

export async function analyzeSalesTrends(input: AnalyzeSalesTrendsInput): Promise<AnalyzeSalesTrendsOutput> {
  return analyzeSalesTrendsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeSalesTrendsPrompt',
  input: {schema: AnalyzeSalesTrendsInputSchema},
  output: {schema: AnalyzeSalesTrendsOutputSchema},
  prompt: `You are an expert sales analyst. Analyze the provided sales data to identify trends and provide actionable insights.

Sales Data: {{{salesData}}}
Start Date: {{{startDate}}}
End Date: {{{endDate}}}

Instructions:
1.  Summarize the overall sales trends during the specified period.
2.  Identify any significant increases or decreases in sales for specific products or categories.
3.  Provide at least three key insights and recommendations for optimizing inventory and promotions based on the analysis.
4.  The output should be concise and easy to understand for a business owner.

Output in JSON format as described by the schema.`,
});

const analyzeSalesTrendsFlow = ai.defineFlow(
  {
    name: 'analyzeSalesTrendsFlow',
    inputSchema: AnalyzeSalesTrendsInputSchema,
    outputSchema: AnalyzeSalesTrendsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
