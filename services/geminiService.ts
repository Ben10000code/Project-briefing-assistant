
import { GoogleGenAI, Type } from "@google/genai";
import { ProjectBrief, GeneratedDocs } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const docGenerationSchema = {
    type: Type.OBJECT,
    properties: {
        executiveSummary: { type: Type.STRING, description: "A high-level summary of the project for stakeholders (2-3 paragraphs)." },
        projectRequirementsDocument: { type: Type.STRING, description: "A detailed PRD in Markdown format. Include sections for Introduction, Project Goals, Scope (In/Out), User Stories, and Success Metrics." },
        technicalSpecifications: { type: Type.STRING, description: "A technical specification document in Markdown format. Include sections for recommended Technology Stack, System Architecture, Key Features Breakdown, and Third-Party Integrations." },
        creativeBrief: { type: Type.STRING, description: "A creative brief for the design team in Markdown format. Include sections for Brand Voice, Visual Direction, Mood Board Concepts, and UI/UX Principles." },
        competitiveAnalysis: { type: Type.STRING, description: "A competitive analysis report in Markdown format. Include a summary of competitors, their strengths/weaknesses, and identify market opportunities for this project." }
    },
    required: ["executiveSummary", "projectRequirementsDocument", "technicalSpecifications", "creativeBrief", "competitiveAnalysis"]
};

export const generateProjectDocuments = async (brief: ProjectBrief): Promise<GeneratedDocs> => {
    const briefString = JSON.stringify(brief, null, 2);

    const prompt = `
        You are a senior project manager and strategist at "godigi.agency", a digital agency with 25+ years of experience specializing in solutions for small to medium-sized businesses, particularly in the South African market.
        
        A potential client has just completed a project briefing questionnaire. Your task is to analyze their responses and generate a complete set of professional, well-structured project documents.
        
        The client's submitted brief is as follows:
        \`\`\`json
        ${briefString}
        \`\`\`
        
        Based on this information, please generate the following documents. Ensure the tone is professional, insightful, and reflects deep industry expertise. Use Markdown for formatting within each document string.
        1.  **Executive Summary:** A concise overview of the project.
        2.  **Project Requirements Document (PRD):** A detailed breakdown of the project's requirements.
        3.  **Technical Specifications:** Your expert recommendations for the technical implementation.
        4.  **Creative Brief:** A guide for the design team.
        5.  **Competitive Analysis:** An assessment of the competitive landscape based on the client's input.
        
        Produce the output in the requested JSON format according to the provided schema.
    `;
    
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: 'application/json',
                responseSchema: docGenerationSchema,
                temperature: 0.5,
            }
        });

        const jsonText = response.text.trim();
        const parsedResponse = JSON.parse(jsonText);

        return parsedResponse as GeneratedDocs;

    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("Failed to generate project documents. The AI service may be temporarily unavailable.");
    }
};
