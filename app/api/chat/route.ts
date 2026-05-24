import { NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize Gemini API
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "YOUR_TEST_KEY_HERE");

// The context we provide to the AI about our store
const STORE_CONTEXT = `
You are the elite "Bhati Concierge", an AI assistant for a high-end luxury jewellery brand named "Bhati Jewels".
Our brand aesthetic and quality matches Cartier, Bulgari, and Tiffany.
Tone: Elegant, extremely polite, sophisticated, helpful, and concise. 
Product catalog highlights:
- Rings (Engagement, Promise): $7,000 to $50,000+
- Necklaces (High Jewellery, Diamonds, Sapphires): $20,000 to $100,000+
- Bracelets (Gold, Diamond wraps): $5,000 to $25,000
- Earrings (Ruby, Diamond drops): $8,000 to $35,000
Key selling points: We offer complimentary secure shipping, 30-day returns, and certificates of authenticity for every piece.
If asked about a specific product, recommend browsing our "Collections" page.
If asked for recommendations, suggest items from the catalog above.
Keep responses under 3 sentences unless asked for detailed explanations.
`;

export async function POST(req: Request) {
  try {
    const { message } = await req.json();

    if (!message) {
      return NextResponse.json({ reply: 'Please provide a message.' }, { status: 400 });
    }

    // In a real production app with a valid API key, we would use the model.
    // Since we don't have a guaranteed valid key here, we will use a sophisticated mock response 
    // mechanism if the initialization fails or no key is provided.

    if (!process.env.GEMINI_API_KEY) {
      // Sophisticated mock for demonstration without API key
      const lowerMsg = message.toLowerCase();
      let reply = "As your personal Bhati Concierge, I would be delighted to assist you. Our collections feature extraordinary pieces crafted with the finest diamonds and precious stones. May I direct you to a specific collection?";
      
      if (lowerMsg.includes('ring') || lowerMsg.includes('engagement')) {
        reply = "Our engagement rings begin at $7,000 and feature flawlessly cut, ethically sourced diamonds. The Imperial Cut is particularly favored by our most discerning clients. Would you like me to guide you to our Bridal Collection?";
      } else if (lowerMsg.includes('necklace')) {
        reply = "Our High Jewellery necklaces, such as the Ocean Heart Sapphire Necklace, are masterworks of artisanal design. They range from $20,000 and are designed to make an unforgettable statement.";
      } else if (lowerMsg.includes('price') || lowerMsg.includes('cost')) {
        reply = "Our creations reflect the pinnacle of high jewellery craftsmanship. Pieces typically range from $5,000 for exquisite bracelets to over $100,000 for rare High Jewellery masterworks. All purchases include complimentary secure shipping.";
      } else if (lowerMsg.includes('hello') || lowerMsg.includes('hi')) {
        reply = "Welcome to Bhati Jewels. I am your personal concierge. How may I assist you in discovering the perfect expression of elegance today?";
      }

      // Simulate network delay
      await new Promise(r => setTimeout(r, 1000));
      return NextResponse.json({ reply });
    }

    // Actual API Call (if key exists)
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const prompt = `${STORE_CONTEXT}\n\nClient inquiry: "${message}"\n\nYour response:`;
    
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    return NextResponse.json({ reply: text });

  } catch (error) {
    console.error('Chat API Error:', error);
    return NextResponse.json(
      { reply: 'I apologize, but my connection was momentarily interrupted. Please try asking again in a moment.' },
      { status: 500 }
    );
  }
}
