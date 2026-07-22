import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

export async function analyzePlantImage(imageBuffer, mimeType) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not defined in the environment variables.');
  }

  const ai = new GoogleGenAI({ apiKey });

  // List of candidate models to try in order of preference & availability.
  // gemini-flash-lite-latest is confirmed working for this API key.
  const candidateModels = Array.from(new Set([
    process.env.GEMINI_MODEL,
    'gemini-flash-lite-latest',
    'gemini-2.0-flash-lite',
    'gemini-flash-latest',
    'gemini-3.5-flash'
  ].filter(Boolean)));

  // Build the inlineData image part (confirmed working format)
  const imagePart = {
    inlineData: {
      data: imageBuffer.toString('base64'),
      mimeType: mimeType
    }
  };

  const prompt = `You are a plant expert and horticulturist. Analyze the plant in this image carefully and provide a detailed report.

Return ONLY a valid JSON object (no markdown, no code blocks) with exactly this structure:
{
  "plantName": "Common Name (Scientific Name)",
  "isHealthy": true,
  "healthStatus": "A detailed paragraph describing what you observe about the plant's current health.",
  "diagnoses": [
    {
      "name": "Issue name",
      "description": "Detailed explanation of the issue and how to treat it.",
      "severity": "Low"
    }
  ],
  "wateringSchedule": "Specific watering frequency and technique for this plant.",
  "sunlightRequirements": "Specific light conditions this plant needs.",
  "fertilizerSuggestions": "Specific fertilizer type, frequency, and application method.",
  "careTips": [
    "Specific actionable care tip 1",
    "Specific actionable care tip 2",
    "Specific actionable care tip 3",
    "Specific actionable care tip 4"
  ]
}

Rules:
- Set "isHealthy" to true if the plant looks healthy, false if there are visible issues.
- If healthy, "diagnoses" should be an empty array [].
- If the image contains no plant, set plantName to "Unknown / Non-Plant Object", isHealthy to false, diagnoses to [], and wateringSchedule/sunlightRequirements/fertilizerSuggestions to "N/A".
- Respond with ONLY the JSON object, nothing else.`;

  let lastError = null;

  for (const modelName of candidateModels) {
    try {
      console.log(`[Gemini AI] Attempting with model: ${modelName}`);

      const response = await ai.models.generateContent({
        model: modelName,
        contents: [{
          role: 'user',
          parts: [
            { text: prompt },
            imagePart
          ]
        }],
        config: {
          responseMimeType: 'application/json',
        }
      });

      const responseText = response.text;
      const parsed = JSON.parse(responseText);
      console.log(`[Gemini AI] Success with model: ${modelName}`);
      return parsed;

    } catch (error) {
      console.warn(`[Gemini AI] Model ${modelName} failed: ${error.message}`);
      lastError = error;
    }
  }

  throw new Error(`Plant analysis failed. Last error: ${lastError?.message}`);
}
