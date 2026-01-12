const OpenAI = require('openai');

class AIService {
  constructor() {
    this.openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });
  }

  // Extract structured animal behavior data from text using AI
  async extractBehaviorData(text, sourceUrl) {
    try {
      // Check if API key is configured
      if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'your_openai_api_key_here') {
        console.error('❌ OpenAI API key not configured properly');
        throw new Error('OpenAI API key not configured. Please set OPENAI_API_KEY in .env file');
      }

      console.log(`🤖 Extracting behaviors from ${text.length} characters of text`);

      const prompt = `
Analyze the following text about animal behavior and extract structured information.
Return a JSON object with the following structure:
{
  "behaviors": [
    {
      "species": "name of the animal species",
      "behavior": "concise description of the behavior",
      "context": "environmental or situational context",
      "tags": ["tag1", "tag2"],
      "metadata": {
        "environmentalFactors": ["factor1", "factor2"],
        "seasonality": "season if mentioned",
        "socialInteraction": "type of social interaction if any"
      },
      "confidence": 0.0-1.0
    }
  ]
}

Text:
${text.substring(0, 3000)}

Extract multiple behaviors if present. If no animal behavior information is found, return an empty behaviors array.
`;

      const response = await this.openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content: 'You are an expert zoologist and data extraction specialist. Extract animal behavior information from text and structure it as JSON. Always return a "behaviors" array.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.3,
        response_format: { type: "json_object" }
      });

      const content = response.choices[0].message.content;
      console.log('🤖 AI Response:', content.substring(0, 200) + '...');
      const data = JSON.parse(content);
      
      // Handle single or multiple behaviors
      const behaviors = Array.isArray(data.behaviors) ? data.behaviors : (data.species ? [data] : []);
      
      console.log(`✅ Extracted ${behaviors.length} behaviors`);
      
      return behaviors.map(behavior => ({
        ...behavior,
        source: {
          url: sourceUrl,
          siteName: new URL(sourceUrl).hostname
        },
        rawText: text.substring(0, 500)
      }));

    } catch (error) {
      console.error('❌ AI extraction error:', error.message);
      if (error.response) {
        console.error('API Error Response:', error.response.data);
      }
      // Return empty array instead of throwing to allow scraping to continue
      return [];
    }
  }

  // Classify behavior type
  async classifyBehavior(behaviorText) {
    try {
      const response = await this.openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content: 'Classify animal behavior into categories: hunting, mating, social, migration, feeding, territorial, defensive, parental, or other.'
          },
          {
            role: 'user',
            content: behaviorText
          }
        ],
        temperature: 0.2,
        max_tokens: 50
      });

      return response.choices[0].message.content.trim().toLowerCase();
    } catch (error) {
      console.error('Classification error:', error.message);
      return 'other';
    }
  }

  // Generate summary of multiple behaviors
  async summarizeBehaviors(behaviors) {
    try {
      const behaviorTexts = behaviors.map(b => 
        `${b.species}: ${b.behavior}`
      ).join('\n');

      const response = await this.openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content: 'Summarize animal behavior patterns and identify trends.'
          },
          {
            role: 'user',
            content: `Summarize these animal behaviors:\n${behaviorTexts}`
          }
        ],
        temperature: 0.5,
        max_tokens: 300
      });

      return response.choices[0].message.content;
    } catch (error) {
      console.error('Summary error:', error.message);
      throw error;
    }
  }
}

module.exports = new AIService();
