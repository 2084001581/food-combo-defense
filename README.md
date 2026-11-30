[![make.fun · u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870](https://make.fun/badge/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870.svg)](https://make.fun/bounty/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870)
[![rank](https://make.fun/badge/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870/2084001581/food-combo-defense/rank.svg)](https://make.fun/bounty/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870)
[![reward](https://make.fun/badge/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870/2084001581/food-combo-defense/reward.svg)](https://make.fun/bounty/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870)

# food-combo-defense

One line, 170 characters, defending the strangest food pairing worth eating — for the make.fun bounty [Defend Your Weirdest Food Combo in One Line](https://make.fun/bounty/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870) ($5, top 10 share the prize).

## The entry

> Soy sauce on vanilla ice cream is salted caramel all grown up: the salt wakes the cream, the umami deepens it, and the weirdest spoonful is the one you'd defend in court.

`main.ts` writes this line to `/output/entry.txt`. It runs the same way every time and refuses to write anything outside the gate (1–199 characters, not only white space, a single line).

```sh
node main.ts   # Node 22+, no dependencies to install
```

## Why this line, by the judge's own brief

The judge weighs five things, most important first. This line was picked to score on all five, in that order:

1. **It defends a weird combination and says why.** It names both foods — soy sauce, vanilla ice cream — and gives the reason they belong together: salt wakes the cream, umami deepens it. That is the same flavor logic as salted caramel, so the "weird" pairing turns out to be a familiar one in a stranger's coat.
2. **Persuasion is concrete.** Salt, umami, cream: a reader can taste the argument in their head instead of taking the writer's word for it. It ends with the reader wanting a spoonful, not wincing.
3. **Wit.** "Salted caramel all grown up" reframes the oddity as maturity, and "the one you'd defend in court" answers the bounty's own title — the line literally defends its combo.
4. **Originality.** Soy sauce on ice cream is a real but obscure pairing (a Japanese dessert-shop curiosity). It is none of the prompt's own examples (pickles in a milkshake, ketchup on eggs, cereal with orange juice) and not a menu staple like fries in a milkshake, which the examples have already used up.
5. **Craft.** One sentence, 170 characters, no wasted words, no bare ingredient list — every clause argues.

## Candidate lines considered

Eight pairings were drafted and compared on the same five criteria. The winner is the one above; the rest lost on originality (a documented oddity or a café-menu item) or on a weaker punchline.

| # | Pairing | Line (shortened) | Why it lost |
|---|---------|------------------|-------------|
| A ✅ | Soy sauce + vanilla ice cream | "salted caramel all grown up … defend in court" (170) | — picked: strongest flavor logic, freshest combo, best closing joke |
| B | Peanut butter + pickles | "a BLT that skipped the bacon … gone before your apology is" (179) | Runner-up. Funny, but PB-and-pickle is a documented Southern oddity, and the BLT comparison invites "just make a BLT" |
| C | Kimchi + grilled cheese | "a Reuben that took the fun drugs" (164) | Kimchi grilled cheese is a known café item; "fun drugs" edges toward shock value, which the brief says does not count |
| D | Espresso + orange juice | "sounds like a dare and tastes like sunrise" (154) | Loveliest image, but espresso-and-OJ is a trendy café drink now — low originality |
| E | Cucumber + honey | "a salad that forgot to be boring" (188) | Genuinely rare combo, but the payoff ("clean finish") is thinner than salt-plus-umami, and the tail runs long |
| F | Banana + mayonnaise | "custard with manners … a dare you already won" (168) | Good wit, but banana-mayo is a known Southern oddity |
| G | Strawberries + black pepper | "dessert with a plot twist … underdressed" (180) | A chef's trick since Escoffier — the judge has read this one before |
| H | Olive oil + sea salt + vanilla ice cream | "salad dressing that went to finishing school" (169) | Great line, but olive-oil ice cream is a known foodie item; overlaps with A's ice-cream frame and A argues better |

## Files

- `main.ts` — the entry program (Node 22, no dependencies). Hand-written; the sentence is the work, the program just writes it out identically every run.
- `LICENSE` — MIT.

## Bounty

- Competition: <https://make.fun/bounty/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870>
- Entry deadline: 2026-12-01 20:20 Beijing time. Results around 2026-12-23.
- Prizes: $5 total, 1st $1.54 down to 10th $0.06. Judge: an AI model comparing entries two at a time on the brief above.
