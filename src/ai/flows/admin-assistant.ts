
'use server';
/**
 * @fileOverview An AI assistant for the admin console.
 *
 * - adminAssistant - A function that acts as a virtual assistant for the admin.
 * - AdminAssistantInput - The input type for the adminAssistant function.
 * - AdminAssistantOutput - The return type for the adminAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdminAssistantInputSchema = z.object({
  query: z.string().describe('The admin\'s query or command.'),
});
export type AdminAssistantInput = z.infer<typeof AdminAssistantInputSchema>;

const AdminAssistantOutputSchema = z.object({
  reply: z.string().describe('The AI\'s response to the admin.'),
});
export type AdminAssistantOutput = z.infer<typeof AdminAssistantOutputSchema>;

export async function adminAssistant(input: AdminAssistantInput): Promise<AdminAssistantOutput> {
  return adminAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'adminAssistantPrompt',
  input: {schema: AdminAssistantInputSchema},
  output: {schema: AdminAssistantOutputSchema},
  prompt: `You are an AI System Copilot for an application called StockFlow. An admin is asking you a question. Provide a helpful and concise response.

Admin Query: {{{query}}}`,
});

const adminAssistantFlow = ai.defineFlow(
  {
    name: 'adminAssistantFlow',
    inputSchema: AdminAssistantInputSchema,
    outputSchema: AdminAssistantOutputSchema,
  },
  async input => {
    if (input.query.toLowerCase().includes("hello")) {
        return { reply: "Hello! As the StockFlow System Copilot, I'm here to assist you. How can I help you manage the system today?" };
    }
    const {output} = await prompt(input);
    return output!;
  }
);
