require('dotenv').config();
const axios = require('axios');

const OLLAMA_HOST = process.env.OLLAMA_HOST || 'http://localhost:11434';
const MODEL = process.env.OLLAMA_MODEL || 'codellama:7b';

async function ask(prompt, systemPrompt = '') {
  try {
    const response = await axios.post(`${OLLAMA_HOST}/api/generate`, {
      model: MODEL,
      system: systemPrompt,
      prompt,
      stream: false
    });
    return response.data.response;
  } catch (err) {
    if (err.code === 'ECONNREFUSED') {
      return 'Error: Ollama is not running. Start it with: ollama serve';
    }
    return `Error: ${err.message}`;
  }
}

async function explainCode(code) {
  const system = 'You are an expert developer. Explain code clearly and concisely.';
  return ask(`Explain this code:\n\n${code}`, system);
}

async function fixBug(code, errorMsg) {
  const system = 'You are a senior developer. Fix the bug and explain what was wrong.';
  return ask(`Fix this bug:\n\nCode:\n${code}\n\nError:\n${errorMsg}`, system);
}

async function generateFunction(description, language = 'JavaScript') {
  const system = `You are an expert ${language} developer. Write clean, production-ready code.`;
  return ask(`Write a ${language} function that: ${description}`, system);
}

module.exports = { ask, explainCode, fixBug, generateFunction };
