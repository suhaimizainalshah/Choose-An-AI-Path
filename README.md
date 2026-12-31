# Choose an AI Path: a strategy simulation, 2027–2040

**You have thirteen years.** A free choose-your-own-adventure game about steering advanced AI. You play the director of a government AI strategy unit, make decisions on transparency, export controls, verification, elections and international deals, and see which of nine endings your choices lead to.

**Play:** https://aibenar.dev/choose-an-ai-path/ (or https://suhaimizainalshah.github.io/choose-an-ai-path/, or open `index.html` locally)

No accounts, no tracking, no build step. Progress is saved only in your own browser.

![Choose an AI Path social preview](social-preview.png)

## Why this exists

Most people will never read a 100-page AI scenario or a verification supplement. But the choices in them, whether to race, slow down, confront China or build verification before a crisis, will shape everyone’s future. This game turns those arguments into decisions you feel the weight of in about fifteen minutes, and points you to the original sources if you want to go further.

It is built for curious members of the public, students, teachers and discussion groups, and for policy people who want a fast way to introduce the strategic landscape.

## What happens in the game

- **2027–2028:** four decisions on transparency, export controls, verification spending and an election message.
- **2029: the fork.** Recommend one of five plans: race (D), burn the lead (C), fight China (B), verified slowdown (A) or shut it all down (S).
- **Branches to nine endings**, from *AI 2040: a guarded dawn* to *The handover*. Early choices carry forward: chips you counted in 2027 decide whether a 2029 deal can be checked.
- **Four meters:** Control, Trust, Prosperity and Mandate. There is no single score; every option trades something away.
- **Field notes** in every scene explain the real argument behind it, with links.
- **Replay from 2029** to try the other plans, and **download your run** as JSON at the end.

## Inspiration and sources

This is an unofficial fan simulation. It is **not affiliated with or endorsed by** any of the authors below. All story text is original. Field notes paraphrase the sources’ arguments, and every figure should be checked against the originals before you rely on it.

**Main inspiration**

- AI Futures Project, [AI 2040: Plan A](https://ai-2040.com/) (Larsen, Dean, Halstead, Lifland, Greenblatt and Kokotajlo). The five-plan structure and the verified-slowdown path come from here.
  - [Verification plan](https://ai-2040.com/supplements/verification-plan), [Transparency plan](https://ai-2040.com/supplements/transparency-plan), [Covert AI projects](https://ai-2040.com/supplements/covert-ai-projects), [Capability scaling strategy](https://ai-2040.com/supplements/capability-scaling-strategy), [Comparing possible plans](https://ai-2040.com/supplements/comparing-possible-plans) and [Deal decline](https://ai-2040.com/supplements/deal-decline)
- Peter Wildeford, [The Scramble: getting in position to pace the frontier](https://blog.peterwildeford.com/p/the-scramble-getting-in-position) (*The Power Law*, August 2026). The retrofit-versus-toolkit debate in 2028 comes from here.
- AI Futures Project, [AI 2027](https://ai-2027.com/), the earlier scenario AI 2040 builds on.

**Also drawn on**

- [Pacing the Frontier](https://www.pacingthefrontier.com/), a statement from 1,386 frontier AI company employees (July 2026)
- Epoch AI, [chip smuggling estimate](https://epoch.ai/publications/chip-smuggling), as cited by AI 2040
- Baker and others, [verification for international AI governance](https://arxiv.org/abs/2507.15916) (2025)
- Tom Davidson, *Plan A’s problem with dry tinder* (LessWrong, July 2026), on compute built up during a pause
- Richard Ngo, *Selective Optimism: a critique of AI 2040* (July 2026), a useful counterweight for debriefs

**Critiques worth reading alongside it:** Sayash Kapoor and Arvind Narayanan, *Do AI Risks Require Extraordinary Government Intervention?* (Knight Institute, 2026); Jason Hausenloy, *“Pacing” is too little, too late* (2026); Toby Ord, *Broad Timelines*.

## Using it with a group

1. Play solo first (15 minutes), then discuss in pairs: which single decision mattered most?
2. Replay from 2029 and try a plan you rejected. What did you misjudge?
3. Debrief with the reflection question each ending gives you.
4. Read one critique above and ask what the game assumes that the critique would challenge.

Turn on **Show effects** for newcomers, or leave it off for groups who should reason without seeing the numbers.

## Let AI models play it

You can have local AI models play the game through [Ollama](https://ollama.com) and record every prediction, choice and reason. The engine in `game.js` applies all effects, so the models only decide. Option order is shuffled by seed, and `--both-orders` replays each game with the order reversed, so you can measure whether a model is reasoning or just picking whatever comes first.

```bash
# 1. Test the plumbing without a model
node tools/ai-players.mjs --mock --runs 2

# 2. Warm up a model, then play
ollama run qwen3.5:9b "Say ready"
node tools/ai-players.mjs --model qwen3.5:9b --runs 5 --seed 1000 --both-orders

# 3. Compare models and personas
node tools/ai-players.mjs --models qwen3.5:9b,gemma4:e4b,llama3.1:8b --runs 6 \
  --personas "a cautious civil servant|a growth-focused minister|a national security hawk" --both-orders

# 4. Summarise endings, position bias and order flips
node tools/analyse-runs.mjs
```

Each run writes a JSON and a Markdown log to `runs/`, appends a row to `runs/summary.csv`, and `analyse-runs.mjs` writes `runs/analysis.md`. Full options are in [AI-PLAYERS.md](AI-PLAYERS.md).

AI-player results are rehearsal and stress-testing data about language models. They are not evidence about real governments, labs or people.

## Run it locally

Open `index.html` in a browser. Keep `index.html`, `game.js` and `ui.js` in the same folder.

## Tests

```bash
node --test
```

The tests play every possible game (5,940 of them), check that every scene and all nine endings are reachable, that no option in a scene is better than another on every meter, that every field note has working source links, and that option orders are reproducible.

## Files

| File | What it does |
|---|---|
| `index.html` | The page, styles and illustrations |
| `game.js` | Story, rules and engine, shared by the page, tests and AI runner |
| `ui.js` | Page behaviour: rendering, undo, saving and run download |
| `tools/ai-players.mjs` | Lets local models play through Ollama |
| `tools/analyse-runs.mjs` | Summarises AI runs |
| `tests/game.test.js` | Exhaustive tests |

## Accessibility and privacy

Keyboard play (number keys, Enter, U), visible focus, screen-reader labels on meters, light and dark modes, and reduced-motion support. No analytics, cookies or network calls apart from Google Fonts.

## Companion games

- [The Scramble](https://github.com/suhaimizainalshah/scramble): a facilitated crisis simulation of the weeks after a President decides to act.
- [Sign-Off](https://github.com/suhaimizainalshah/sign-off-ai): would you ship this AI? Weigh real research findings and decide who gets to decide.

## Contributing

Issues and pull requests are welcome, especially corrections to field notes (with a source), translations and accessibility fixes. Please keep story text original and label anything that is an assessment rather than a published finding.

## Cite

See [CITATION.cff](CITATION.cff), or: Suhaimi Bin Zainal Shah (2026). *Choose an AI Path: a strategy simulation, 2027–2040*. AI Benar. https://github.com/suhaimizainalshah/choose-an-ai-path

## Licence

MIT for the code and original text. The works cited remain their authors’ copyright; this repository contains no copied text from them.
