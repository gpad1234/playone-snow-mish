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
Analyze the following text about animal behavior using the Five Domains Model framework.
Extract structured information and classify behaviors into these domains:

**Five Domains Model:**
1. NUTRITION: Food/water quality, availability, intake
2. ENVIRONMENT: Habitat complexity, shelter, temperature, lighting
3. HEALTH: Injuries, disease, physical fitness, pain indicators
4. BEHAVIOR: Interactions with environment, other animals, and humans
5. MENTAL_STATE: Affective experiences (anxiety, fear, pain, comfort, joy)

Return a JSON object with the following structure:
{
  "behaviors": [
    {
      "species": "name of the animal species",
      "behavior": "concise description of the behavior",
      "context": "environmental or situational context",
      "tags": ["tag1", "tag2"],
      "fiveDomains": {
        "primaryDomain": "NUTRITION|ENVIRONMENT|HEALTH|BEHAVIOR|MENTAL_STATE",
        "nutritionIndicators": ["indicator1", "indicator2"] or null,
        "environmentIndicators": ["factor1", "factor2"] or null,
        "healthIndicators": ["status1", "status2"] or null,
        "behavioralInteractionType": "environmental|social-animal|social-human|self-motivated" or null,
        "mentalStateIndicators": ["positive: play, comfort" or "negative: fear, anxiety"] or null
      },
      "metadata": {
        "environmentalFactors": ["factor1", "factor2"],
        "seasonality": "season if mentioned",
        "socialInteraction": "type of social interaction if any"
      },
      "confidence": 0.0-1.0
    }
  ]
}

**Classification Guidelines:**
- Classify each behavior into its PRIMARY domain
- Include relevant indicators for ALL applicable domains
- For BEHAVIOR domain, specify interaction type
- For MENTAL_STATE, distinguish positive (play, comfort) vs negative (fear, anxiety) welfare indicators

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
      
      console.log(`✅ Extracted ${behaviors.length} behaviors using Five Domains Model`);
      
      return behaviors.map(behavior => ({
        ...behavior,
        // Map Five Domains data to flat structure for database
        domainClassification: behavior.fiveDomains?.primaryDomain || null,
        nutritionIndicators: behavior.fiveDomains?.nutritionIndicators ? JSON.stringify(behavior.fiveDomains.nutritionIndicators) : null,
        environmentIndicators: behavior.fiveDomains?.environmentIndicators ? JSON.stringify(behavior.fiveDomains.environmentIndicators) : null,
        healthIndicators: behavior.fiveDomains?.healthIndicators ? JSON.stringify(behavior.fiveDomains.healthIndicators) : null,
        behavioralInteractionType: behavior.fiveDomains?.behavioralInteractionType || null,
        mentalStateIndicators: behavior.fiveDomains?.mentalStateIndicators ? JSON.stringify(behavior.fiveDomains.mentalStateIndicators) : null,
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
