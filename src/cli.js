#!/usr/bin/env node
require('dotenv').config();
const readline = require('readline');
const { ask, explainCode, fixBug, generateFunction } = require('./assistant');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log('🤖 Local LLM Code Assistant');
console.log('Commands: ask, explain, fix, generate, exit\n');

function prompt() {
  rl.question('❯ ', async (input) => {
    const [cmd, ...rest] = input.trim().split(' ');
    const text = rest.join(' ');

    if (cmd === 'exit') {
      console.log('Goodbye!');
      rl.close();
      return;
    }

    let result;
    if (cmd === 'ask') result = await ask(text);
    else if (cmd === 'explain') result = await explainCode(text);
    else if (cmd === 'generate') result = await generateFunction(text);
    else result = await ask(input.trim());

    console.log(`\n💡 ${result}\n`);
    prompt();
  });
}

prompt();
