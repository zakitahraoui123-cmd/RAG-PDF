import { Pinecone } from '@pinecone-database/pinecone';
import chunkcut from './chunk.js';
import { indexName } from './config.js';
import dotenv from "dotenv";

dotenv.config()
export const pc = new Pinecone({
  apiKey: process.env.APIKEY
});

const indexes = await pc.listIndexes();
const exist= indexes.indexes.find(i=>i.name===indexName)
if(!exist){
await pc.createIndexForModel({
  name: indexName,
  cloud: 'aws',
  region: 'us-east-1',
  embed: {
    model: 'llama-text-embed-v2',
    fieldMap: { text: 'chunk_text' },
  },
  waitUntilReady: true,
});
}