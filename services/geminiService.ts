
import { GoogleGenAI } from "@google/genai";
import { PixelStyle, AssetCategory } from "../types";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API_KEY is not defined in process.env");
  }
  return new GoogleGenAI({ apiKey });
};

export const generatePixelArt = async (prompt: string, style: PixelStyle, category: AssetCategory): Promise<string> => {
  const ai = getClient();

  // 1. Base Category Prompt
  let categoryPrompt = "";
  switch (category) {
    case AssetCategory.UI_FRAME:
      categoryPrompt = "Game UI Asset, A 9-slice scaling compatible User Interface Window Frame or Dialog Box. The center should be solid color or empty space for text. Decorative borders.";
      break;
    case AssetCategory.BUTTON:
      categoryPrompt = "Game UI Asset, A solitary User Interface Button or Banner. Rectangular or pill shape.";
      break;
    case AssetCategory.ICON_SET:
      categoryPrompt = "Game UI Asset, A grid sheet of 4 distinct icons.";
      break;
    case AssetCategory.BACKGROUND:
      categoryPrompt = "Game Texture, seamless seamless tileable background pattern.";
      break;
    case AssetCategory.SPRITE:
    default:
      categoryPrompt = "Game Sprite Asset, Character or Object.";
      break;
  }

  // 2. Style Specifics
  let stylePrompt = "";
  switch (style) {
    case PixelStyle.EIGHT_BIT:
      stylePrompt = "NES style, 8-bit, limited color palette, retro aesthetic, sharp edges, pixel perfect.";
      break;
    case PixelStyle.SIXTEEN_BIT:
      stylePrompt = "SNES style, 16-bit, vibrant colors, detailed shading, pixel perfect.";
      break;
    case PixelStyle.GAMEBOY:
      stylePrompt = "Gameboy style, 4 shades of green monochrome, pixel perfect, dot matrix look.";
      break;
    case PixelStyle.CYBERPUNK:
      stylePrompt = "Cyberpunk style, neon colors, high contrast, holographic, glitch aesthetic.";
      break;
    case PixelStyle.FANTASY_RPG:
      stylePrompt = "Fantasy RPG UI style, parchment textures, gold/wood borders, medieval aesthetic, skeuomorphic pixel art.";
      break;
    case PixelStyle.ICONS:
      stylePrompt = "Clear silhouette, high readability, 32x32 sprite style.";
      break;
    default:
      stylePrompt = "Pixel art style, high quality.";
  }

  // 3. Construct Final Prompt
  const finalPrompt = `${categoryPrompt} Description: ${prompt}. Style: ${stylePrompt} Isolate on a solid plain distinct background for easy removal. High quality professional game art.`;

  try {
    const response = await ai.models.generateImages({
      model: 'imagen-4.0-generate-001',
      prompt: finalPrompt,
      config: {
        numberOfImages: 1,
        outputMimeType: 'image/jpeg',
        aspectRatio: category === AssetCategory.BUTTON || category === AssetCategory.UI_FRAME ? '16:9' : '1:1',
      },
    });

    const generatedImage = response.generatedImages?.[0]?.image;
    
    if (!generatedImage || !generatedImage.imageBytes) {
      throw new Error("No image generated");
    }

    return `data:image/jpeg;base64,${generatedImage.imageBytes}`;
  } catch (error) {
    console.error("Error generating pixel art:", error);
    throw error;
  }
};
