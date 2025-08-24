// This is a server-side file.
'use server';

/**
 * @fileOverview Determines if a low stock alert is critical and requires immediate notification, considering factors like upcoming workshops, restock time, and alternative items.
 *
 * - `lowStockReasoning` - Function to determine if a low stock alert is critical.
 * - `LowStockReasoningInput` - Input type for the `lowStockReasoning` function.
 * - `LowStockReasoningOutput` - Output type for the `lowStockReasoning` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const LowStockReasoningInputSchema = z.object({
  itemName: z.string().describe('The name of the item with low stock.'),
  stockLevel: z.number().describe('The current stock level of the item.'),
  minimumThreshold: z.number().describe('The minimum stock threshold for the item.'),
  upcomingWorkshops: z.string().describe('Details about upcoming workshops that require the item, including dates and quantities needed. If there are no upcoming workshops, this should be an empty string.'),
  restockTime: z.string().describe('The estimated time it takes to restock the item, e.g., "3 days", "1 week".'),
  alternativeItems: z.string().describe('A list of alternative items that can be used in place of the item, or an empty string if there are no alternatives.'),
});

export type LowStockReasoningInput = z.infer<typeof LowStockReasoningInputSchema>;

const LowStockReasoningOutputSchema = z.object({
  isCritical: z.boolean().describe('Whether the low stock situation is critical and requires immediate notification.'),
  reasoning: z.string().describe('The reasoning behind the determination of criticality.'),
});

export type LowStockReasoningOutput = z.infer<typeof LowStockReasoningOutputSchema>;

export async function lowStockReasoning(input: LowStockReasoningInput): Promise<LowStockReasoningOutput> {
  return lowStockReasoningFlow(input);
}

const prompt = ai.definePrompt({
  name: 'lowStockReasoningPrompt',
  input: {schema: LowStockReasoningInputSchema},
  output: {schema: LowStockReasoningOutputSchema},
  prompt: `You are an AI assistant helping a workshop manager determine if a low stock alert is critical and requires immediate notification.

  Consider the following factors:
  - Item Name: {{itemName}}
  - Current Stock Level: {{stockLevel}}
  - Minimum Threshold: {{minimumThreshold}}
  - Upcoming Workshops: {{upcomingWorkshops}}
  - Restock Time: {{restockTime}}
  - Alternative Items: {{alternativeItems}}

  Based on these factors, determine if the low stock situation is critical. A critical situation requires immediate notification. Provide a brief reasoning for your determination.

  Response should follow this format:
  {
    "isCritical": true or false,
    "reasoning": "explain your reasoning here"
  }`,
});

const lowStockReasoningFlow = ai.defineFlow(
  {
    name: 'lowStockReasoningFlow',
    inputSchema: LowStockReasoningInputSchema,
    outputSchema: LowStockReasoningOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
