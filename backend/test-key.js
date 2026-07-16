const { GoogleGenAI } = require("@google/genai");
require("dotenv").config({ path: "./.env" });

const apiKey = process.env.GEMINI_API_KEY;
console.log("Loaded API Key:", apiKey ? `${apiKey.substring(0, 10)}... (length: ${apiKey.length})` : "UNDEFINED");
console.log("Model:", process.env.GEMINI_MODEL);

if (!apiKey) {
  console.error("API Key not found in .env");
  process.exit(1);
}

const ai = new GoogleGenAI({ apiKey });

async function run() {
  try {
    console.log("Sending request to GoogleGenAI...");
    const response = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL || "gemini-2.5-flash",
      contents: "Hello, say 'API key is working!' if you can hear me.",
    });
    console.log("SUCCESS! Response:", response.text);
  } catch (error) {
    console.error("FAILURE! Error invoking Gemini:", error);
  }
}

run();
