# CounterfactualOps

CounterfactualOps uses AI to generate failure counterfactuals before agentic rollouts.

## How to Run (from zero)
### Prerequisites
- Git
- Node.js 18+

### Setup
1. `git clone https://github.com/sundaiclaw/sundai-counterfactualops.git`
2. `cd sundai-counterfactualops`

### Run
1. `npm install`
2. `CC_API_KEY=<your_key> CC_BASE_URL=https://computecommunity.com/sundai-server/v1 CC_MODEL=MiniMaxAI/MiniMax-M2.5 npm start`
3. Open `http://localhost:10000`

## Limitations
- Requires valid Compute Community credentials on server env.
- No org-specific policy memory yet.

Build on Sundai Club on March 8, 2026  
Sundai Project: TO_BE_FILLED
