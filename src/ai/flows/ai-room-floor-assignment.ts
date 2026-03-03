'use server';
/**
 * @fileOverview An AI-powered tool for suggesting optimal room and floor assignments for new students.
 *
 * - aiRoomFloorAssignment - A function that handles the room and floor assignment process.
 * - AiRoomFloorAssignmentInput - The input type for the aiRoomFloorAssignment function.
 * - AiRoomFloorAssignmentOutput - The return type for the aiRoomFloorAssignment function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RoomConfigSchema = z.object({
  roomNumber: z.string().describe('The unique identifier for the room (e.g., 101, 203A).'),
  capacity: z.number().int().positive().describe('The maximum number of students the room can accommodate.'),
  currentOccupancy: z.number().int().min(0).describe('The current number of students occupying the room.'),
});

const FloorConfigSchema = z.object({
  floorNumber: z.number().int().positive().describe('The floor number (e.g., 1, 2, 3).'),
  genderAssignment: z.enum(['Male', 'Female', 'Mixed']).describe('The gender assigned to this floor.'),
  rooms: z.array(RoomConfigSchema).describe('A list of rooms on this floor.'),
});

const AiRoomFloorAssignmentInputSchema = z.object({
  newStudentGender: z.enum(['Male', 'Female']).describe('The gender of the new student to be assigned.'),
  dormitoryConfig: z.array(FloorConfigSchema).describe('The current configuration of the dormitory, including floors, gender assignments, and room details.'),
});
export type AiRoomFloorAssignmentInput = z.infer<typeof AiRoomFloorAssignmentInputSchema>;

const AiRoomFloorAssignmentOutputSchema = z.object({
  suggestedFloorNumber: z.number().int().positive().nullable().describe('The suggested floor number for the new student, or null if no assignment is possible.'),
  suggestedRoomNumber: z.string().nullable().describe('The suggested room number for the new student, or null if no assignment is possible.'),
  reasoning: z.string().describe('An explanation of why this assignment was suggested, or why no assignment could be made.'),
});
export type AiRoomFloorAssignmentOutput = z.infer<typeof AiRoomFloorAssignmentOutputSchema>;

export async function aiRoomFloorAssignment(input: AiRoomFloorAssignmentInput): Promise<AiRoomFloorAssignmentOutput> {
  return aiRoomFloorAssignmentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiRoomFloorAssignmentPrompt',
  input: {schema: AiRoomFloorAssignmentInputSchema},
  output: {schema: AiRoomFloorAssignmentOutputSchema},
  prompt: `You are an AI assistant for a dormitory administrator. Your task is to suggest the most optimal room and floor assignment for a new student based on the provided dormitory configuration, gender rules, existing occupancy, and available capacity.

Here are the rules and criteria you must follow:
1.  **Gender Matching**: A new student must be assigned to a floor that matches their gender. If a floor is 'Mixed', either gender can be assigned.
2.  **Available Capacity**: Only suggest rooms and floors that have available capacity (current occupancy < capacity). A room must have at least one spot free.
3.  **Optimal Placement**: Among valid options, prioritize rooms/floors that help balance occupancy across the dormitory. Try to fill up rooms efficiently without overcrowding, aiming for a balanced distribution.
4.  **No Assignment**: If no suitable room can be found based on the rules, state that no assignment is possible and explain why.

**Input Data:**

New Student's Gender: {{{newStudentGender}}}

Dormitory Configuration:
{{#each dormitoryConfig}}
  Floor Number: {{{floorNumber}}}
  Gender Assignment: {{{genderAssignment}}}
  Rooms:
  {{#each rooms}}
    Room Number: {{{roomNumber}}}
    Capacity: {{{capacity}}}
    Current Occupancy: {{{currentOccupancy}}}
  {{/each}}
{{/each}}

Based on the above information, suggest the most optimal room and floor for the new student, along with your reasoning. Provide the output in a structured JSON format as described in the output schema.
If no suitable room is found, return 'null' for 'suggestedFloorNumber' and 'suggestedRoomNumber', and explain the reason in the 'reasoning' field. Otherwise, provide the specific floor and room numbers.`,
});

const aiRoomFloorAssignmentFlow = ai.defineFlow(
  {
    name: 'aiRoomFloorAssignmentFlow',
    inputSchema: AiRoomFloorAssignmentInputSchema,
    outputSchema: AiRoomFloorAssignmentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
