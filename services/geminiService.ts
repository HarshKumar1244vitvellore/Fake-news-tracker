
import { GoogleGenAI } from "@google/genai";
import { VerificationStatus, GroundingSource } from "../types";

// Always use named parameter and process.env.API_KEY directly as per guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export interface VerificationResult {
  status: VerificationStatus;
  score: number;
  report: string;
  sources: GroundingSource[];
}

export const verifyClaim = async (title: string, description: string): Promise<VerificationResult> => {
  try {
    const prompt = `Fact check the following claim:
Title: ${title}
Description: ${description}

Analyze the credibility of this claim using current information. 
Provide a "Verification Status" (one of: Verified, Debunked, Inconclusive).
Provide a "Fake Score" from 0 to 100, where 100 is definitely false/disinformation.
Provide a concise 2-sentence explanation of your finding.`;

    // Use gemini-3-flash-preview for basic text tasks like fact-checking
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        temperature: 0.1,
      },
    });

    // Access the response text property directly as per guidelines
    const text = response.text || "No response from AI.";
    
    // Extract grounding chunks from response candidates to provide source citations
    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    
    const sources: GroundingSource[] = chunks
      .filter(chunk => chunk.web)
      .map(chunk => ({
        title: chunk.web?.title || "Source",
        uri: chunk.web?.uri || "#"
      }));

    // Simple heuristic parser for the response content
    let status = VerificationStatus.INCONCLUSIVE;
    if (text.toLowerCase().includes('debunked') || text.toLowerCase().includes('false')) status = VerificationStatus.DEBUNKED;
    else if (text.toLowerCase().includes('verified') || text.toLowerCase().includes('true')) status = VerificationStatus.VERIFIED;

    const scoreMatch = text.match(/\d+/);
    const score = scoreMatch ? parseInt(scoreMatch[0]) : 50;

    return {
      status,
      score,
      report: text,
      sources: sources.slice(0, 5) // Return up to top 5 citations
    };
  } catch (error) {
    console.error("Verification error:", error);
    return {
      status: VerificationStatus.INCONCLUSIVE,
      score: 50,
      report: "The verification engine encountered an error. Please try again later.",
      sources: []
    };
  }
};
