import { GoogleGenAI, Type } from '@google/genai';
import { Preferences } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const FALLBACK_ITEMS = [
  {
    id: 'fb-1',
    name: 'Classic White T-Shirt',
    description: 'A premium cotton essential for everyday wear.',
    price: 1299,
    imageSearchKeyword: 't-shirt'
  },
  {
    id: 'fb-2',
    name: 'Slim Fit Denim Jeans',
    description: 'Comfortable stretch denim with a modern cut.',
    price: 2499,
    imageSearchKeyword: 'jeans'
  },
  {
    id: 'fb-3',
    name: 'Leather Moto Jacket',
    description: 'Edgy and stylish, perfect for layering.',
    price: 5999,
    imageSearchKeyword: 'leather jacket'
  },
  {
    id: 'fb-4',
    name: 'Floral Summer Dress',
    description: 'Lightweight and breezy for warm days.',
    price: 3499,
    imageSearchKeyword: 'dress'
  },
  {
    id: 'fb-5',
    name: 'Classic Sneakers',
    description: 'Versatile footwear that goes with everything.',
    price: 4599,
    imageSearchKeyword: 'sneakers'
  },
  {
    id: 'fb-6',
    name: 'Tailored Blazer',
    description: 'Sharp and professional for any occasion.',
    price: 4999,
    imageSearchKeyword: 'blazer'
  },
  {
    id: 'fb-7',
    name: 'Silk Evening Gown',
    description: 'Elegant and sophisticated for formal events.',
    price: 8999,
    imageSearchKeyword: 'gown'
  },
  {
    id: 'fb-8',
    name: 'Casual Chinos',
    description: 'Perfect balance of comfort and style.',
    price: 1999,
    imageSearchKeyword: 'chinos'
  },
  {
    id: 'fb-9',
    name: 'Oversized Knit Sweater',
    description: 'Cozy and warm for chilly evenings.',
    price: 2899,
    imageSearchKeyword: 'sweater'
  }
];

export async function getFashionSuggestions(preferences: Preferences) {
  const colorText = preferences.color ? ` in ${preferences.color} color` : '';
  const brandText = preferences.brand ? ` from the brand ${preferences.brand} (or similar style)` : '';
  const sizeText = preferences.size ? ` available in size ${preferences.size}` : '';

  const prompt = `Act as a high-end fashion stylist. Suggest 12 highly fashionable and trendy clothing items or complete outfits for a ${preferences.gender} to wear for a ${preferences.wearType} occasion during ${preferences.weather} weather${colorText}${brandText}${sizeText}.
  The prices should be in Indian Rupees (INR) and realistic for the Indian market.
  If priceSort is 'lowToHigh', suggest budget-friendly but stylish items. If 'highToLow', suggest premium designer items. Current sort: ${preferences.priceSort || 'None'}.
  Return a JSON array of objects.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              name: { type: Type.STRING },
              description: { type: Type.STRING },
              price: { type: Type.NUMBER },
              imageSearchKeyword: { type: Type.STRING, description: "A single simple keyword describing the clothing item (e.g., 'dress', 'jacket', 'shirt', 'sneakers', 'suit') to be used for image search." }
            },
            required: ["id", "name", "description", "price", "imageSearchKeyword"]
          }
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("Empty response");
    
    const items = JSON.parse(text);
    return items.map((item: any) => ({
      ...item,
      // Using LoremFlickr to get real photos related to the product keyword and fashion
      imageUrl: `https://loremflickr.com/600/800/${encodeURIComponent(item.imageSearchKeyword)},fashion?lock=${Math.floor(Math.random() * 1000)}`
    }));
  } catch (e) {
    // Return fallback data if API fails (e.g., quota exceeded)
    return FALLBACK_ITEMS.map(item => ({
      ...item,
      imageUrl: `https://loremflickr.com/600/800/${encodeURIComponent(item.imageSearchKeyword)},fashion?lock=${Math.floor(Math.random() * 1000)}`
    }));
  }
}

let chatSession: any = null;

export async function sendCustomerCareMessage(message: string) {
  try {
    if (!chatSession) {
      chatSession = ai.chats.create({
        model: "gemini-2.5-flash",
        config: {
          systemInstruction: "You are a helpful customer care assistant for VogueAI, an AI-powered fashion store in India. Help users with complaints, order tracking, and general inquiries. Be polite, concise, and maintain a premium brand voice. Prices are in INR."
        }
      });
    }
    const response = await chatSession.sendMessage({ message });
    return response.text;
  } catch (e) {
    return "I apologize, but our AI concierge is currently experiencing high traffic. Please try again in a few moments or contact our human support team via the Team menu.";
  }
}
