import { GoogleGenAI, Type } from "@google/genai";
import { Artifact } from "../types";

const ARTIFACT_SCHEMA = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      id: { type: Type.STRING },
      name: { type: Type.STRING },
      origin: { type: Type.STRING },
      coordinates: {
        type: Type.ARRAY,
        items: { type: Type.NUMBER },
        description: "[latitude, longitude]"
      },
      description: { type: Type.STRING },
      period: { type: Type.STRING },
      category: { type: Type.STRING },
      imageUrl: { type: Type.STRING }
    },
    required: ["id", "name", "origin", "coordinates", "description", "period", "category"]
  }
};

export async function fetchArtifacts(): Promise<Artifact[]> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error("GEMINI_API_KEY is missing");
    return getFallbackArtifacts();
  }

  const ai = new GoogleGenAI({ apiKey });
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: "Generate a list of 25 famous artifacts from the British Museum. For each, include its name, origin country/city, precise latitude and longitude of origin, a brief description, historical period, and category (e.g., Sculpture, Manuscript, Jewelry).",
      config: {
        responseMimeType: "application/json",
        responseSchema: ARTIFACT_SCHEMA
      }
    });

    const data = JSON.parse(response.text);
    return data;
  } catch (error) {
    console.error("Error fetching artifacts from Gemini:", error);
    return getFallbackArtifacts();
  }
}

function getFallbackArtifacts(): Artifact[] {
  return [
    {
      id: "rosetta-stone",
      name: "Rosetta Stone",
      origin: "Rashid (Rosetta), Egypt",
      coordinates: [31.3986, 30.4161],
      description: "A granodiorite stele inscribed with three versions of a decree issued in Memphis, Egypt, in 196 BC.",
      period: "Ptolemaic Period",
      category: "Inscribed Stone",
      imageUrl: "https://picsum.photos/seed/rosetta/800/600"
    },
    {
      id: "elgin-marbles",
      name: "Parthenon Sculptures (Elgin Marbles)",
      origin: "Athens, Greece",
      coordinates: [37.9715, 23.7267],
      description: "A collection of Classical Greek marble sculptures made under the supervision of the architect and sculptor Phidias.",
      period: "Classical Greece",
      category: "Sculpture",
      imageUrl: "https://picsum.photos/seed/athens/800/600"
    },
    {
      id: "benin-bronzes",
      name: "Benin Bronzes",
      origin: "Benin City, Nigeria",
      coordinates: [6.3350, 5.6037],
      description: "A group of more than a thousand metal plaques and sculptures that decorated the royal palace of the Kingdom of Benin.",
      period: "13th - 19th Century",
      category: "Metalwork",
      imageUrl: "https://picsum.photos/seed/benin/800/600"
    }
  ];
}
