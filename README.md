# DSPH Faculty & Staff AI Training

Source for the **AI Workshops for DSPH** website — a hands-on workshop series introducing AI tools to faculty, staff, and graduate students at the Dornsife School of Public Health, Drexel University.

**Live site:** https://aquistbe.github.io/DSPH-Faculty-and-Staff-AI-Training/

## About the series

Short, hands-on, one-hour workshops on Zoom for faculty, staff (administrative and research), and graduate students. Each is a brief overview followed by activities that fit in the hour.

- **Four core sessions** run in the fall and repeat in winter quarter: Core 1 · Foundations & Capabilities, Core 2 · Workflow Enhancement, Core 3 · Set It Up Once, Core 4 · Verify, Disclose, Decide.
- **Electives**, offered once a year by demand: Documents & Visuals (Adobe), AI for Curriculum Development, and How I Use AI: Building This Course.
- **Self-paced tracks**: 46 topics across seven tracks, plus learning paths by role.

Dates are on the site's home page. The focus is on Drexel-provided tools: **Microsoft 365 Copilot Premium** (main tool; free opt-in for faculty and professional staff), **ChatGPT Edu** (second tool; main tool for students), **Microsoft Copilot Chat with Enterprise Data Protection**, **Zoom AI Companion**, and **Adobe AI tools**, with Drexel data-classification guidance throughout.

## How it's built

The site is built with [Quarto](https://quarto.org). Content lives in plain-text `.qmd` files; Quarto renders them to HTML in `docs/`, which GitHub Pages serves.

- `index.qmd` — home (overview, schedule, data privacy)
- `workshop1.qmd` — Core 1 · Foundations & Capabilities
- `workshop2.qmd` — Core 2 · Workflow Enhancement
- `workshop3.qmd` — Core 3 · Set It Up Once
- `workshop5.qmd` — Core 4 · Verify, Disclose, Decide
- `workshop4.qmd` — Elective · Documents & Visuals (Adobe)
- `copilot-session.qmd` — Elective · Copilot and Your Other AI Tools (both decks are built by `_tools/build_copilot_session.js`)
- `workshop6.qmd` — Elective · AI for Curriculum Development
- `how-i-use-ai.qmd` — Elective · How I Use AI: Building This Course
- `tracks.qmd` and `tracks/` — self-paced tracks and topics
- `paths.qmd` — learning paths by role
- `tools.qmd` — Drexel-approved tools and data rules
- `copilot-features.qmd` — a tour of Copilot Premium's features
- `resources.qmd` — guides and further learning
- `slides/`, `demo-materials/`, `instructor-guides/` — session slides, fictional demo files, and facilitator notes
- `_quarto.yml` — site config (navigation, theme)
- `styles.css` — Drexel-themed styling
- `docs/` — rendered output served by GitHub Pages

## Editing and publishing

1. Edit a `.qmd` file.
2. Render: `quarto render`
3. Commit and push:

   ```bash
   git add .
   git commit -m "Update content"
   git push
   ```

The live site updates a minute or two after each push.

## Visibility

The site includes a `noindex` tag and a `robots.txt` so it is not listed by search engines. This is not access control — anyone with the link can view it. For a true Drexel-login restriction, the site would need to be hosted behind Drexel SSO.

## Contact

D. Alex Quistberg, PhD, MPH — [daq26@drexel.edu](mailto:daq26@drexel.edu)
