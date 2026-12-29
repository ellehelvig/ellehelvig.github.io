# Elle Helvig | HR transformation and applied AI

A portfolio for recruiters and HR/AI leaders reviewing independent project work by an HR and talent leader seeking remote roles as Chief of Staff to a Chief People Officer, and Director and Senior Manager roles in talent management, AI enablement, and HR transformation.
Explore the design choices, executable examples, and limits behind each case study.

[Open the portfolio](https://ellehelvig.github.io/) · [Playbook evidence](https://github.com/ellehelvig/hr-ai-transformation-playbook/blob/main/docs/evidence-index.md) · [Resolve demo](https://ellehelvig.github.io/peopleops-resolution-agent/) · [Resolve results](https://github.com/ellehelvig/peopleops-resolution-agent/blob/main/docs/evaluation-results.md)

[Project walkthroughs](https://ellehelvig.github.io/walkthroughs.html) · [Connected case](https://ellehelvig.github.io/connected-case.html)

## Evidence and testing

The site keeps synthetic software behavior separate from organizational outcomes.

[Validation record](docs/portfolio-validation.md): local/source links, project navigation, keyboard access and desktop/mobile layout were checked. This does not establish employment outcomes, adoption or production readiness.

## Selected work

- **[HR AI Transformation Playbook](https://github.com/ellehelvig/hr-ai-transformation-playbook):** Choose an HR AI use case, redesign the work, and inspect a governed pilot decision on fictional evidence. [Walkthrough](https://ellehelvig.github.io/walkthroughs.html#playbook) · [Run locally](https://github.com/ellehelvig/hr-ai-transformation-playbook#try-a-pilot-evidence-review-no-packages) · [Evidence](https://github.com/ellehelvig/hr-ai-transformation-playbook/blob/main/docs/evidence-index.md)

- **[The Human Boundary](https://github.com/ellehelvig/the-human-boundary):** Decide what AI should do in an HR process, what must stay human, and whether the human review is real. [Walkthrough](https://ellehelvig.github.io/walkthroughs.html#human-boundary) · [Run locally](https://github.com/ellehelvig/the-human-boundary#quick-start) · [Evidence](https://github.com/ellehelvig/the-human-boundary/blob/main/reports/examples/resume-screening-as-deployed.md)

- **[People Leadership OS](https://github.com/ellehelvig/people-leadership-os):** Run a fictional Office of the CPO through issues, a source-linked weekly brief, a project board and decision records. [Walkthrough](https://ellehelvig.github.io/walkthroughs.html#leadership-os) · [Run locally](https://github.com/ellehelvig/people-leadership-os#run-the-brief-check-locally) · [Evidence](https://github.com/ellehelvig/people-leadership-os/blob/main/briefs/2026-w46-cpo-brief.md)

- **[Resolve](https://github.com/ellehelvig/peopleops-resolution-agent):** Follow a fictional HR request through policy lookup and simulated review, then inspect the routing failures that keep production use on hold. [Walkthrough](https://ellehelvig.github.io/walkthroughs.html#resolve) · [Try in browser](https://ellehelvig.github.io/peopleops-resolution-agent/) · [Evidence](https://github.com/ellehelvig/peopleops-resolution-agent/blob/main/docs/evaluation-results.md)

- **[Second Look](https://github.com/ellehelvig/second-look):** Follow a fictional candidate from an adverse decision to an explanation, data correction and reconsideration by a different reviewer. [Walkthrough](https://ellehelvig.github.io/walkthroughs.html#second-look) · [Run locally](https://github.com/ellehelvig/second-look#try-it) · [Evidence](https://github.com/ellehelvig/second-look/blob/main/docs/example-explanation.md)

- **[Work Experiment Lab](https://elle-helvig-work-experiment-lab.lovable.app):** Compare synthetic workplace experiments, see accuracy block scaling, and record a decision with an owner and next review. The source remains private. [Walkthrough](https://ellehelvig.github.io/walkthroughs.html#work-experiment-lab) · [Try in browser](https://elle-helvig-work-experiment-lab.lovable.app) · [Evidence](https://elle-helvig-work-experiment-lab.lovable.app/brief)

The site uses static HTML and CSS. It presents reference designs and synthetic demonstrations, with no measured business outcomes or production-readiness claim.

## Preview locally

Requires Python 3. From a directory where you want the clone:

```bash
git clone https://github.com/ellehelvig/ellehelvig.github.io.git
cd ellehelvig.github.io
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [http://127.0.0.1:8000](http://127.0.0.1:8000). Stop the server with Ctrl+C.

## Automated validation

Run `python3 scripts/check_links.py` to check local destinations. CI adds published GitHub source and anchor checks, plus desktop/mobile browser tests for project links, keyboard navigation, skip-link focus, and horizontal overflow. Run browser checks locally with `npm ci`, `npx playwright install chromium`, and `npm test`.

## Maintain the site

Edit `index.html` for copy and case studies, and `styles.css` for layout. Check desktop, mobile, keyboard navigation, and disclosures before proposing publication. GitHub Pages deploys the default branch after merge; a review branch is not the live site.

Link to current project evidence instead of copying test counts into this site. Use fictional examples only. Keep private source material and real HR data outside the repository.

[MIT license](LICENSE) · [Elle Helvig](https://github.com/ellehelvig)

## Content and rights

[MIT](LICENSE) covers original source code and verified original design contributions only. Personal biography, career history, portraits, and testimonials are **all rights reserved**. Personal content in `README.md`, `index.html`, `walkthroughs.html` and `connected-case.html` is excluded. `og-image.png`, `apple-touch-icon.png`, and `favicon-32.png` are excluded uploads pending origin confirmation. [NOTICE](NOTICE) lists every excluded file path and third-party exception; the [asset-origin inventory](docs/asset-origin.md) records the checks. Review screenshots are outside MIT.
