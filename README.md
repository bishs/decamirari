# Decamirari

From *deca*, ten, and *mirari*, Latin for "to wonder". Open it at https://bishs.github.io/decamirari/ and install it from the browser menu.

Up to ten discoveries a day, chosen on your device from a wider daily pool. An installable, offline-ready web app with no build step and no server.

- `feed.json`: the pool of stories, in English and Latin American Spanish. New ones are added daily and dropped after 21 days.
- `topics.json`: subjects and their parts.
- `learn.js`: how ratings, and opening or saving a story, turn into picks. Seven a day fit your taste, three come from subjects you have rated least, and all aim one step above your reading level.
- `art.js`: the drawn picture behind each photo, also used when a photo is missing.
- `mine.js`: the optional personal search, run on the reader's own Claude API key.
- `vendor/`: the official Anthropic SDK 1.25.0, bundled unchanged with esbuild.
- `sw.js`: offline support. Raise the number in `SHELL` whenever an app file (not `feed.json`) changes.

Ratings are kept only in the browser. A Claude API key, if someone adds one, is kept in their browser too and is sent only to api.anthropic.com, along with their topic scores, level and past story titles. It is stored unencrypted, and other pages on the same `github.io` address could read it, so use a key with a low spending limit. Photos load from their publishers and are credited on each card; they are not copied here.

## Use and rights

Anyone may use, copy, change and share this.

- Code: MIT License, see `LICENSE`.
- Story text in `feed.json` (titles, summaries, explanations): [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Credit "Decamirari". The text is written by an AI from the linked sources and can contain mistakes, so check the source before relying on it.
- Pictures: not covered. They belong to the publishers credited on each card, load from their sites, and may not be reused without their permission. If you own one and want it removed, open an issue.
- Fonts Gabarito and Figtree: SIL Open Font License, in `fonts/`.
- Anthropic SDK in `vendor/`, bundled into one file with esbuild: Apache License 2.0, in `vendor/LICENSE-anthropic-sdk`.

This project is not affiliated with Anthropic or with the sources it links to.

## Run it

Run it locally with `python3 -m http.server`.
