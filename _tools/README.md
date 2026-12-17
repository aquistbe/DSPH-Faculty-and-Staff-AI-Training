# Build tools

## Website

Quarto renders the site into `docs/`. From the repository root:

```sh
quarto render
```

## PowerPoint decks

The editable decks in `slides/` are built from the scripts here with
[pptxgenjs](https://gitbrent.github.io/PptxGenJS/). Install it once:

```sh
cd _tools && npm install
```

Both decks use screenshots of some HTML slides (the use cases in Core 1, the
figures and worked examples in Core 2). Capture them first (needs Google
Chrome), then build.

**Core 1:**

```sh
_tools/shoot_slides.sh slides/workshop1.html /tmp/w1img 8 9 10 11 12 13
node _tools/build_w1_pptx.js slides/DSPH_Workshop1_Foundations_and_Capabilities.pptx /tmp/w1img
```

**Core 2:**

```sh
_tools/shoot_slides.sh slides/workshop2.html /tmp/w2img 5 6 7 11 16 17 18 19
node _tools/build_w2_pptx.js slides/DSPH_Workshop2_Workflow_Enhancement.pptx /tmp/w2img
```

The slide text lives in each build script, separately from the HTML deck.
Update the script to match `slides/workshopN.html` before you rebuild, or the
new deck will carry the old wording.

**Copilot session:** one script holds the slide content and writes both the HTML
deck and the PowerPoint. No screenshots needed.

```sh
node _tools/build_copilot_session.js
```

It borrows its styles and navigation from `slides/workshop3.html`.

The Core 3 deck has no build script.
