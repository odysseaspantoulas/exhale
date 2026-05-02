# EXHALE

A meditative web experience.

Every three hours, a new passage from a creative voice appears. You read it, slowly. The text fills in like the rhythm of breath — grey to dark, word by word. You can press the eye to see a piece of art instead. You can roll the dice for something new. You can copy what's on the page, or download what you see.

That's it. There is nothing else.

## What's on the page

- **A passage.** Curated quotes from artists, designers, musicians, filmmakers — Rick Rubin, Jony Ive, Agnes Martin, John Cage, Picasso, Dieter Rams, others. The same passage shows for everyone in the same three-hour window, so a small shared moment is possible.
- **An artwork.** Pulled from the Met Museum, the Art Institute of Chicago, and the Rijksmuseum — collectively a few thousand vetted pieces. The work changes daily; the dice rolls a new one whenever you want.
- **A switch from light to dark.** Because sometimes you read in one and sometimes the other.

## How it works

Static HTML, CSS, JavaScript. No build step. No backend. No tracking.

The artwork pool is built in the browser on first visit by querying the three museum APIs in parallel, then cached in `localStorage` for the day.

## Inspirations

Braun design language. Rick Rubin's *The Creative Act*. The slow internet.

## License

MIT — see [LICENSE](./LICENSE).

## Author

Created by [Odysseas Pantoulas](https://odysseaspantoulas.com).
