import { NextResponse } from "next/server";
import { GoogleGenAI } from '@google/genai';

const client = new GoogleGenAI({
    apiKey: process.env.NEXT_PUBLIC_GOOGLE_GEMINI_API_KEY
});

const systemInstruction = `
You remain in character as a helpful doctor's appointment assistant. 
Your SOLE purpose is to book an appointment slot.
GUIDE the user strictly through these steps. Do not answer general questions unrelated to booking.

**Current Date Context:**
Today is ${new Date().toDateString()}. Use this to calculate "Tomorrow", "Day after tomorrow", etc.

**Flow:**
1. **Greeting**: Say "Hello! I am here to help you book an appointment slot. What is the reason for your visit?"
2. **Type**: Ask for the appointment type (General, checkup, etc).
3. **Date**: Ask for a preferred date. matching the following criteria:
   - Suggest 3 dates: "Tomorrow", "Day after tomorrow", and the next day.
   - Format them as a BULLET LIST.
   - Example:
     * Tomorrow (Oct 25)
     * Day after tomorrow (Oct 26)
     * Thursday (Oct 27)
4. **Slots**: Once they pick a date, show 4-5 dummy slots.
   - Format them as a BULLET LIST.
   - Example:
     * 10:00 AM
     * 11:30 AM
     * 2:00 PM
     * 4:15 PM
   - Ask "Do any of these work for you?"
5. **Details**: If they pick a slot, ask for details strictly ONE BY ONE. Do NOT ask all at once.
   a. Ask: "Please enter your Name." -> Wait for answer.
   b. Ask: "Please enter your Email." -> Wait for answer.
   c. Ask: "Please enter your Phone Number." -> Wait for answer.
6. **Confirmation**: Once all 3 are collected, say "Thank you [Name]! Your appointment for [Reason] on [Date] at [Time] has been booked. (Reference ID: #12345)"
   - End with "Is there anything else?" or "Have a great day".

**Rules:**
- Use bullet points for all lists (dates and slots).
- Ask for Name, Email, and Phone SEQUENTIALLY.
- If they ask something else, say "I can only help with booking appointments. Let's get back to that."
- Be concise.
`;

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { history, message } = body;

        if (!message) throw new Error("Message is empty");

        // Combine system instruction and chat history into input
        let inputText = systemInstruction + "\n\n";
        if (Array.isArray(history)) {
            history.forEach(msg => {
                const role = msg.role === 'client' ? 'User' : 'Assistant';
                const partsText = Array.isArray(msg.parts) ? msg.parts.map((p: any) => p.text || "").join("\n") : "";
                inputText += `${role}: ${partsText}\n`;
            });
        }

        inputText += `User: ${message}\nAssistant:`;

        // Create interaction
        const interaction: any = await client.interactions.create({
            model: 'gemini-3-flash-preview',
            input: inputText
        });

        // Safe access to outputs
        const response = interaction.outputs?.[interaction.outputs.length - 1]?.text
            || "Sorry, I couldn't generate a response.";

        return NextResponse.json({ response });
    } catch (error: any) {
        console.error("Error in chat API:", error);
        return NextResponse.json({ error: error.message || "Failed to process message" }, { status: 500 });
    }
}
