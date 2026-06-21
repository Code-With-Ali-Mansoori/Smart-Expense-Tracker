import { GoogleGenAI } from "@google/genai";
import config from "../config/index.js";
const ai = new GoogleGenAI({
    apiKey: config.Gemini_API_KEY,
});
export const generate_content = async (title, description) => {
    try {
        const prompt = `
    Generate a 1-2 small line of summary text and 
    one Tag like 'Tags : Financial, News, Task, Study, Bills, etc'
    for given a Data such are Title : ${title} and Description : ${description}.
    Return result in JSON format with two keys: "summary" (string) and "tags" (string).`;
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
            }
        });
        const text = response.text;
        if (!text) {
            throw new Error("No response text from Gemini API");
        }
        const data = JSON.parse(text);
        return {
            summary: data.summary || "",
            tags: data.tags || "",
        };
    }
    catch (error) {
        console.log(error);
        throw error;
    }
};
//# sourceMappingURL=genAi_config.js.map