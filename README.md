# Nobody wrote this code

Hares and foxes live in a small field. Each one is a small program, and no person wrote it. The code started random and evolves a little every day.

**[Watch them live](https://evolving-code.vercel.app)**

![Hares and foxes in a field, and the code of one hare with the line it is using right now](docs/preview.png)

Look at the best code of today: [best hare](creatures/best-hare.js) and [best fox](creatures/best-fox.js).

## How it works

1. The first 120 hares and 60 foxes got random code.
2. In every generation they play four matches. Hares score by eating and staying alive, foxes by catching hares.
3. Good ones have more children. A child is a copy of its mother with one or two random mistakes, sometimes with a piece from a second parent.
4. Repeat. The season changes every 30 generations, and in winter there is less grass.

A person wrote the world: its rules, what a creature can sense, and its five actions (`left`, `right`, `walk`, `run`, `rest`). Turning towards food was never written. It had to be found.

## Does it work?

Generation 100 against the random creatures of the first day, in 100 worlds that were never used before:

| | First day | Generation 100 |
|---|---|---|
| Grass eaten by one hare | 3.7 | 29.2 |
| Hares caught by one fox | 2.4 | 4.5 |

Most of this was learned in the first 20 generations. After that the scores against the first day stay about the same.

## Run it

You need Node 22 and nothing else.

```
node evolve.mjs 20       # twenty more generations
node evolve.mjs new 7    # a new world from other random code
node --test
```

To see the page, run `npx serve docs`. The page and the daily job use the same [sim.js](docs/sim.js), so what you see is what evolved.
