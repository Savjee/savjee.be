---
title: "How fast does a kid generate tokens?"
date: 2026-12-20
thumbnail: true
upload_directory: /uploads/2026-12-how-fast-does-a-kid-generate-tokens
tags:
    - AI
    - LLM
---

The other day, my son was telling me a story. Halfway through a sentence, he got stuck searching for his next word: "And then the dog went... uhm... the dog... uhm..."

He was probably just distracted. But I couldn't help but think of a large language model. It also generates text one word (or token) at a time. Always looking for the next one that fits.

Which made me wonder: how fast do humans generate "tokens"? And how do we compare to large language models?

## How fast do humans talk?
Luckily, scientists have been measuring this for decades by counting how many syllables per second come out of someone's mouth^[Kowal, O'Connell & Sabin (1975), as summarized in [Sawyer, Chon & Ambrose (2008)](https://pmc.ncbi.nlm.nih.gov/articles/PMC2621061/).]^[[Yuan, Liberman & Cieri (2006)](https://www.ldc.upenn.edu/sites/default/files/interspeech2006-towards-integrated-understanding.pdf), based on the Switchboard corpus of telephone conversations. They measured about 193 words per minute, which works out to roughly 4.3 syllables per second.]:

<!--
| Age | Syllables per second |
|---|---|
| 6 years old | 2.15 |
| 8 years old | 2.86 |
| 10 years old | 3.24 |
| 12 years old | 3.26 |
| 14 years old | 3.83 |
| 16 years old | 4.00 |
| 18 years old | 3.84 |
| > 18 years old | 4.3 |
-->

![Speaking speed of humans by age: about 2 syllables per second at age 6, rising to about 4 at age 16, with adults at 4.3](/trivia/how-fast-does-a-kid-generate-tokens/humans-syllables-per-second.svg)

Sure enough, the older we get, the faster we can talk. An adult can talk roughly twice as fast as a 6-year old.


## Tokens
But language models don't talk in syllables. They work with tokens. A short word like "dog" is usually one token, while longer words get split into multiple tokens.

In English, a token is about ¾ of a word^[OpenAI's rule of thumb: 1 token ≈ 4 characters ≈ ¾ of a word. See [What are tokens and how to count them?](https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them)].

Or turned around: an English word is roughly 1.3 tokens.

Coincidentally, an average English word also has roughly 1.3 syllables.  
So for our purposes: 1 syllable ≈ 1 token. Which means an adult "talks" at 4.3 tokens per second.

## How fast are LLMs?
So how do large language models compare to us?

Let's look at the flagship AI models at the time of writing^[Output speeds as measured by [Artificial Analysis](https://artificialanalysis.ai/leaderboards/models) at the time of writing, at the default or highest effort setting. These include the hidden "thinking" tokens.]:

* Gemini 4 Neon: ~130 tokens per second.
* Claude Opus 5.5: ~118 tokens per second.
* GPT-6.3 Astra: ~53 tokens per second.

Err, we only "generate" 4.3 tokens per second.. Yikes!

If you visualize it, you can barely make out the progression that humans make throughout their lives:

![The same chart with LLMs added on a linear scale: the human line is squashed flat against the bottom](/trivia/how-fast-does-a-kid-generate-tokens/kids-vs-llm-linear.svg)

The slowest model in this lineup is 12 times faster than an adult. While the fastest one is 30 times faster than an adult and 60 times faster than a young child.

Let's put that in perspective: the first Harry Potter book is about 77,000 words, or roughly 100,000 tokens. Gemini would "say" it in about 13 minutes. A kindergartner would need about 13 hours, without a single snack break or bathroom visit.

## Plot twist: LLMs think too
Before we declare total defeat, there's one thing I've been ignoring.

Modern language models are *reasoning models*. Before they answer, they "think" by generating a bunch of tokens that you never see. Only after that do they start writing an actual answer.

So let's compare the speed of *useful* tokens instead. Say you ask GPT-6.3 Astra a question, it thinks for 2,000 tokens and then gives you a 100-token answer^[These numbers are just an example. The amount of thinking varies wildly depending on the question and effort setting. It can be zero, or tens of thousands of tokens.]:

* Thinking: 2,000 tokens at 53 tokens/s = 38 seconds of silence.
* Answering: 100 tokens at 53 tokens/s = 2 seconds.

That's 100 useful tokens in 40 seconds, or roughly 2.5 tokens per second.

Hey, look at that! That's slower than us! About as fast as a 7-year-old, actually. So technically, we *can* beat large language models on speed... if we make them overthink.

Of course, humans think before they speak too (most of us, anyway). But a lot of what we say comes from intuition. A large language model doesn't have that and compensates with reasoning tokens.

## Conclusion
No human can generate tokens as fast as large language models. Only when an LLM has to think long and hard do we have a fighting chance (but then we probably have to do the same).

And yes, I'm completely ignoring whether those generated tokens make any sense at all. Generating tokens is one thing, having them be intelligent is something else.

<br>

*Disclaimer: no children were harmed (or timed with a stopwatch) while writing this trivia piece.*
