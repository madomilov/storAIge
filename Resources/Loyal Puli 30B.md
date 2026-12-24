---
tags:
  - ai
  - resources
---
# Loyal Puli 30B

- **Source:** [@loyal on X](https://x.com/loyal/status/2135520767815405751) (2026-12-23)
- **Model:** [LoyalAI/Loyal-Puli-30B on Hugging Face](https://huggingface.co/LoyalAI/Loyal-Puli-30B)

A 30B local model from Loyal AI, based on Meta's Muse Glimmer 30B. Almost every weight is stored as -1, 0 or +1 (ternary), which takes it from 55.7 GB to 6.9 GB.

- 131K context, thinking and tool calls, text only.
- On an M5 Max: 45 tokens/s with 10 GB peak memory, or 66 tokens/s with a draft model.

## Check the claims
- **"Improving on tool calls" is only on Loyal's own two tests.** On the public tool test (BFCL v4) it drops from 63.9 to 54.4, and it is lower on all eight public tests. Code drops from 90.9 to 76.2 (HumanEval+).
- **"Runs on a base MacBook Air" is not shown.** The model card says the Mac version was only tested on one M5 Max.
- **No GGUF or llama.cpp version yet.** It needs an NVIDIA GPU or a Mac with Apple silicon.
- It is a first checkpoint, still in training.
- **License:** the "No Anthropic License" bans using it with Claude or Claude Code in automated workflows, and requires showing "Powered by Loyal Puli 30B".

## Related
- Index: [[AI]]
