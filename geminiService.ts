import { GoogleGenAI } from '@google/genai';
import type { LearningPlanData } from '../types';

if (!process.env.API_KEY) {
  throw new Error('API_KEY environment variable not set');
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateLearningPlan = async (topic: string): Promise<LearningPlanData> => {
    const prompt = `You are an expert educator. Create a concise and easy-to-understand learning plan for the topic: "${topic}".
Your response MUST be a single, valid JSON object, without any markdown formatting like \`\`\`json at the beginning or end.

The JSON object must have the following structure:
{
  "explanation": "A clear and concise explanation of the topic, written in Markdown format. Use headings, lists, and bold text to structure the content.",
  "examples": "Two or three practical examples illustrating the topic, also in Markdown format. Provide code snippets using markdown fences if applicable.",
  "quiz": [
    {
      "question": "A multiple-choice question to test understanding.",
      "options": [
        "string for option 1",
        "string for option 2",
        "string for option 3",
        "string for option 4"
      ],
      "correctAnswer": "The string of the correct answer, which must exactly match one of the options."
    }
  ]
}

Please provide exactly 3 questions in the 'quiz' array.`;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                tools: [{ googleSearch: {} }],
            },
        });

        const jsonString = response.text;
        
        const cleanedJsonString = jsonString.replace(/^```json\s*|```\s*$/g, '');

        const data: LearningPlanData = JSON.parse(cleanedJsonString);
        return data;
    } catch (error) {
        console.error("Error generating learning plan:", error);
        if (error instanceof SyntaxError) {
             throw new Error("Failed to parse the learning plan from AI response. The response was not valid JSON.");
        }
        throw new Error("Failed to generate the learning plan from the AI.");
    }
};
