import { GoogleGenAI, Type } from "@google/genai";

// This function assumes the API_KEY is set in the environment variables.
// Do not add any UI for managing the API key.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });
