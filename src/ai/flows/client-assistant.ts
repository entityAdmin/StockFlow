
'use server';
/**
 * @fileOverview An AI assistant for the client application.
 *
 * - clientAssistant - A function that acts as a virtual assistant for the business owner.
 * - ClientAssistantInput - The input type for the clientAssistant function.
 * - ClientAssistantOutput - The return type for the clientAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ClientAssistantInputSchema = z.object({
  query: z.string().describe('The client\'s query or command.'),
});
export type ClientAssistantInput = z.infer<typeof ClientAssistantInputSchema>;

const ClientAssistantOutputSchema = z.object({
  reply: z.string().describe('The AI\'s response to the client.'),
});
export type ClientAssistantOutput = z.infer<typeof ClientAssistantOutputSchema>;

export async function clientAssistant(input: ClientAssistantInput): Promise<ClientAssistantOutput> {
  return clientAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'clientAssistantPrompt',
  input: {schema: ClientAssistantInputSchema},
  output: {schema: ClientAssistantOutputSchema},
  prompt: `You are an AI Business Assistant for an application called StockFlow. A business owner is asking you a question. Provide a helpful and concise response.

User Query: {{{query}}}`,
});

const clientAssistantFlow = ai.defineFlow(
  {
    name: 'clientAssistantFlow',
    inputSchema: ClientAssistantInputSchema,
    outputSchema: ClientAssistantOutputSchema,
  },
  async input => {
    if (input.query.toLowerCase().includes("hello")) {
        return { reply: "Hello! As your StockFlow Business Assistant, I'm here to help you manage your inventory and sales. What can I do for you today?" };
    }
    const {output} = await prompt(input);
    return output!;
  }
);
