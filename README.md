# 🤖 Local LLM Code Assistant

A fully offline AI coding assistant optimized for **RTX 4060 + 64GB RAM** systems. Uses Ollama to run local LLMs with VS Code integration via Continue.dev.

## Features
- Offline-first: no API keys, no internet required
- Optimized model configs for RTX 4060 (8GB VRAM)
- VS Code integration via Continue.dev
- Custom prompt templates for JS/Node.js development
- CLI tool to query LLM from terminal

## Recommended Models
| Model | VRAM | Best For |
|-------|------|----------|
| `codellama:7b` | ~4GB | Code completion |
| `deepseek-coder:6.7b` | ~4GB | Code generation |
| `llama3:8b` | ~5GB | General + code |
| `phi3:mini` | ~2GB | Fast completions |

## Quick Start
```bash
# 1. Install Ollama
curl -fsSL https://ollama.com/install.sh | sh

# 2. Pull a model
ollama pull codellama:7b

# 3. Install dependencies
npm install

# 4. Run the CLI assistant
node src/cli.js
```

## VS Code Setup
Install [Continue.dev](https://continue.dev) extension and copy `config/continue-config.json` to `~/.continue/config.json`.

## Folder Structure
```
src/
├── cli.js          # Terminal-based assistant
├── assistant.js    # Core LLM query logic
└── prompts/        # Reusable prompt templates
config/
└── continue-config.json  # VS Code Continue.dev config
```
