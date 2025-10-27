'use server';

/**
 * @fileOverview Defines a Genkit flow for creating AI opponents that strategically use the environment and weapon physics.
 *
 * - createStrategicOpponent - A function that creates strategic AI opponents.
 * - StrategicOpponentInput - The input type for the createStrategicOpponent function.
 * - StrategicOpponentOutput - The return type for the createStrategicOpponent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const StrategicOpponentInputSchema = z.object({
  environmentDescription: z
    .string()
    .describe('Description of the game environment, including platforms and interactive elements.'),
  availableWeapons: z.array(z.string()).describe('List of available weapons with their characteristics (e.g., recoil, projectile speed).'),
  opponentSkills: z.array(z.string()).describe('Skills and behavior patterns of the opponent'),
});
export type StrategicOpponentInput = z.infer<typeof StrategicOpponentInputSchema>;

const StrategicOpponentOutputSchema = z.object({
  strategy: z
    .string()
    .describe(
      'A detailed combat strategy for the AI opponent, considering the environment, available weapons, and player tendencies.'
    ),
});
export type StrategicOpponentOutput = z.infer<typeof StrategicOpponentOutputSchema>;

export async function createStrategicOpponent(input: StrategicOpponentInput): Promise<StrategicOpponentOutput> {
  return strategicOpponentFlow(input);
}

const strategicOpponentPrompt = ai.definePrompt({
  name: 'strategicOpponentPrompt',
  input: {schema: StrategicOpponentInputSchema},
  output: {schema: StrategicOpponentOutputSchema},
  prompt: `You are an AI game strategist designing combat behavior for an AI opponent in a 2D mobile shooter game called Ragdoll Rumble.

The game features a realistic physics engine where characters use ragdoll when hit, weapons have recoil, and projectiles have realistic ballistics.

The AI opponent should strategically use the environment and weapon physics to knock the player off platforms.

Consider the following environment description:
{{{environmentDescription}}}

The AI opponent has access to these weapons:
{{#each availableWeapons}}
- {{{this}}}
{{/each}}

Opponent skills:
{{#each opponentSkills}}
- {{{this}}}
{{/each}}


Based on this information, develop a detailed combat strategy for the AI opponent. The strategy should include:
- How to use weapon recoil to gain an advantage.
- How to utilize the environment's physics to eliminate the player.
- How to predict player movements.
- How to choose weapons according to game situation.
`,
});

const strategicOpponentFlow = ai.defineFlow(
  {
    name: 'strategicOpponentFlow',
    inputSchema: StrategicOpponentInputSchema,
    outputSchema: StrategicOpponentOutputSchema,
  },
  async input => {
    const {output} = await strategicOpponentPrompt(input);
    return output!;
  }
);
