import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

async function run() {
  try {
    let searchPrompt = "Simulate an extremely recent or highly realistic hot crypto news from an English source (like CoinDesk or Blockworks).";
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `Choose and simulate a trending/highly realistic news development from ${searchPrompt}. Then translate and adapt it to French for a Web3 specialized portal.
The news should NOT be about generic old topics, but something modern and exciting (e.g. Layer-3 advances, new regulatory breakthroughs, smart AI-crypto integrations, real-world asset tokenization, innovative DeFi tools, security defense systems).

Return the simulated original and translated version in the requested format.`,
      config: {
        systemInstruction: "You are a professional multilingual translator and senior blockchain news analyst. You write elegant, crisp, high-quality French translations and French adaptations of foreign Web3 news. Always return fully compliant JSON as specified.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            originalSource: {
              type: Type.STRING,
              description: "Name of the original foreign news site (e.g. CoinDesk, Jinse Finance, Coinpost, Odaily)"
            },
            originalLanguage: {
              type: Type.STRING,
              description: "The original language (e.g. English, Chinese, Japanese, Korean)"
            },
            originalTitle: {
              type: Type.STRING,
              description: "The simulated original headline in its original language (English, Chinese, etc.)"
            },
            title: {
              type: Type.STRING,
              description: "The translated & captivating French title for the news feed (clean, professional, and clear)"
            },
            excerpt: {
              type: Type.STRING,
              description: "A short, engaging 1-2 sentence French abstract/teaser summarizing the article"
            },
            content: {
              type: Type.STRING,
              description: "The full article body in French, written with high-quality paragraphs, analytical details, and markdown sub-headings (### heading)"
            },
            category: {
              type: Type.STRING,
              description: "Choose exactly one from these lowercase strings: 'bitcoin', 'ethereum', 'altcoins', 'defi', 'nft', 'ia-crypto', 'regulations'"
            },
            authorName: {
              type: Type.STRING,
              description: "The French or international specialist writer name / translator"
            },
            authorRole: {
              type: Type.STRING,
              description: "Expert title, e.g. 'Chercheur DeFi', 'Journaliste Web3', 'Économiste'"
            },
            readTime: {
              type: Type.STRING,
              description: "Estimated reading time, e.g. '4 min' or '5 min'"
            }
          },
          required: [
            "originalSource",
            "originalLanguage",
            "originalTitle",
            "title",
            "excerpt",
            "content",
            "category",
            "authorName",
            "authorRole",
            "readTime"
          ]
        },
        temperature: 0.85
      }
    });

    console.log("RAW TEXT:\n", response.text);
    const textWithoutTripleQuote = response.text.replace(/```json\n?/, '').replace(/\n?```/, '');
    const data = JSON.parse(textWithoutTripleQuote);
    console.log("PARSE SUCCESS!");
  } catch (error) {
    console.error("AI Generation failed:", error);
  }
}

run();
