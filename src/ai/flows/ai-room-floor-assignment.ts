'use server';
/**
 * @fileOverview Yangi talabalar uchun optimal xona va qavatlarni tavsiya qilish uchun AI vositasi.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RoomConfigSchema = z.object({
  roomNumber: z.string().describe('Xonaning unikal identifikatori (masalan, 101, 203A).'),
  capacity: z.number().int().positive().describe('Xona sig‘ishi mumkin bo‘lgan maksimal talabalar soni.'),
  currentOccupancy: z.number().int().min(0).describe('Xonada hozirda yashayotgan talabalar soni.'),
});

const FloorConfigSchema = z.object({
  floorNumber: z.number().int().positive().describe('Qavat raqami.'),
  genderAssignment: z.enum(['Erkak', 'Ayol', 'Aralash']).describe('Ushbu qavatga tayinlangan jins.'),
  rooms: z.array(RoomConfigSchema).describe('Ushbu qavatdagi xonalar ro‘yxati.'),
});

const AiRoomFloorAssignmentInputSchema = z.object({
  newStudentGender: z.enum(['Erkak', 'Ayol']).describe('Joylashtirilishi kerak bo‘lgan yangi talabaning jinsi.'),
  dormitoryConfig: z.array(FloorConfigSchema).describe('Yotoqxonaning joriy konfiguratsiyasi.'),
});
export type AiRoomFloorAssignmentInput = z.infer<typeof AiRoomFloorAssignmentInputSchema>;

const AiRoomFloorAssignmentOutputSchema = z.object({
  suggestedFloorNumber: z.number().int().positive().nullable().describe('Tavsiya etilgan qavat raqami, yoki joy bo‘lmasa null.'),
  suggestedRoomNumber: z.string().nullable().describe('Tavsiya etilgan xona raqami, yoki joy bo‘lmasa null.'),
  reasoning: z.string().describe('Ushbu tavsiya nima uchun berilganligi yoki nima uchun joy topilmaganligi haqida tushuntirish.'),
});
export type AiRoomFloorAssignmentOutput = z.infer<typeof AiRoomFloorAssignmentOutputSchema>;

export async function aiRoomFloorAssignment(input: AiRoomFloorAssignmentInput): Promise<AiRoomFloorAssignmentOutput> {
  return aiRoomFloorAssignmentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiRoomFloorAssignmentPrompt',
  input: {schema: AiRoomFloorAssignmentInputSchema},
  output: {schema: AiRoomFloorAssignmentOutputSchema},
  prompt: `Siz yotoqxona administratori uchun AI yordamchisiz. Vazifangiz - yangi talaba uchun yotoqxona qoidalari, jinsi va bo‘sh joylarga asoslanib eng mos xona va qavatni tavsiya qilishdir.

Quyidagi qoidalarga amal qiling:
1. **Jins mosligi**: Yangi talaba o‘z jinsiga mos keladigan qavatga joylashtirilishi kerak. Agar qavat 'Aralash' bo‘lsa, har qanday jins vakili joylashishi mumkin.
2. **Bo‘sh joy**: Faqat bo‘sh joyi bor xonalarni tavsiya qiling (hozirgi bandlik < sig‘im).
3. **Optimal joylashuv**: Talabalarni yotoqxona bo‘ylab bir tekis taqsimlashga harakat qiling. Xonalarni haddan tashqari to‘ldirmasdan, samarali to‘ldirishga intiling.
4. **Joy yo‘qligi**: Agar mos xona topilmasa, buni sababi bilan tushuntiring.

**Kirish ma'lumotlari:**

Yangi talaba jinsi: {{{newStudentGender}}}

Yotoqxona holati:
{{#each dormitoryConfig}}
  Qavat: {{{floorNumber}}}
  Jins: {{{genderAssignment}}}
  Xonalar:
  {{#each rooms}}
    Xona raqami: {{{roomNumber}}}
    Sig‘im: {{{capacity}}}
    Hozirgi bandlik: {{{currentOccupancy}}}
  {{/each}}
{{/each}}

Ushbu ma'lumotlarga asoslanib, eng maqbul xona va qavatni tavsiya qiling va sababini o'zbek tilida tushuntiring.`,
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
