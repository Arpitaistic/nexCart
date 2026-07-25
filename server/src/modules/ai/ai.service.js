import { prisma } from '../../shared/prisma.js';
import OpenAI from 'openai';

// Mock OpenAI or real one based on env
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || 'sk-mock-key',
});

export const aiService = {
  async generateEmbedding(text) {
    try {
      if (process.env.OPENAI_API_KEY) {
        const response = await openai.embeddings.create({
          model: 'text-embedding-3-small',
          input: text,
          encoding_format: 'float',
        });
        return response.data[0].embedding;
      }
      
      // Mock embedding if no key provided (vector of 1536 floats)
      return Array.from({ length: 1536 }, () => Math.random() * 2 - 1);
    } catch (error) {
      console.error('Error generating embedding:', error);
      // Fallback mock
      return Array.from({ length: 1536 }, () => Math.random() * 2 - 1);
    }
  },

  async semanticSearch(query, limit = 10) {
    const embedding = await this.generateEmbedding(query);
    
    // We format the array as a pgvector literal: '[0.1, 0.2, ...]'
    const vectorLiteral = `[${embedding.join(',')}]`;

    // Perform vector search using pgvector's <-> operator (L2 distance)
    // Note: this assumes the "Product" table has an embedding column
    // The query returns the closest matches based on embedding
    const products = await prisma.$queryRaw`
      SELECT 
        id, name, description, price, mrp, image, pack_size,
        embedding <-> ${vectorLiteral}::vector as distance
      FROM "Product"
      WHERE is_active = true
      ORDER BY distance ASC
      LIMIT ${limit};
    `;

    return products;
  }
};
