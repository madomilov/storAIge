---
tags:
  - ai
  - resources
---
# Phonon

- **Source:** [Phonon on gradium.ai](https://gradium.ai/phonon) (saved 2026-12-23)
- **Code:** [gradium-ai/xn-ptts on GitHub](https://github.com/gradium-ai/xn-ptts)
- **Model:** [phonon-31m-en on Hugging Face](https://huggingface.co/gradium/phonon-31m-en)
- **Try it:** [browser demo](https://gradium.ai/demos/phonon-in-browser/)

Small open-weight text-to-speech model from Gradium that runs offline on phones, laptops, a Raspberry Pi 5 or in the browser, with no GPU needed.

- **Phonon 31m:** English only, 64 MB.
- **Phonon 40m:** 74.6 MB. One model per language (15 languages, Spanish included), or one multilingual model for English, French, German, Spanish and Portuguese.
- Smaller English versions go down to 4.5M (11.5 MB).
- Comes with ready-made synthetic voices. Cloned or designed voices are made in Gradium's Studio or API, then downloaded for local use.
- Works from Rust, Python, Swift, a server or the browser.

## Check the claims
- **Speed is Gradium's own figure:** starts speaking in 7 ms on a MacBook Air M5, and in 38 ms on a Raspberry Pi 5 (31m). The page doesn't give the test conditions.
- **Not the most accurate with fixed voices:** on the page's own English chart, Phonon 31m gets 2.44% of words wrong, against 1.71% for Kokoro-82M and 1.69% for Paradee-8M. With cloned voices it gets 0.72%, close to the best on that chart (0.70%).
- **License:** only the English 31m is Apache 2.0. All the others, including the Spanish and multilingual ones, are CC BY-NC 4.0, so commercial use needs a paid license. Gradium says even a free app can count as commercial.
- It only speaks. Speech-to-text is a separate Gradium product.

## Related
- Index: [[AI]]
- [[cuddle-1]]: another voice model
- [[Mod Free Clip 2]]: talking to AI through earbuds; Phonon could be the voice that answers, running on the phone
