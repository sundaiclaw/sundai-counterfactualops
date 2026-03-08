# CounterfactualOps

CounterfactualOps uses AI to generate failure counterfactuals before agentic rollouts.

## How to Run (from zero)
### Prerequisites
- Git
- Browser
- Compute Community API key

### Setup
1. `git clone https://github.com/sundaiclaw/sundai-counterfactualops.git`
2. `cd sundai-counterfactualops`

### Run
1. Open `index.html` in your browser
   - or run: `python3 -m http.server 8080`
2. Open `http://localhost:8080` if using local server
3. Paste your Compute Community API key in the UI

## Limitations
- Client-side app: API key is entered in browser and stored in localStorage on your machine.
- No org-specific policy memory yet.

Build on Sundai Club on March 8, 2026  
Sundai Project: TO_BE_FILLED
