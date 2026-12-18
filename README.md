<div align="center">

# ✦ Angel Jain — Portfolio

**2nd-year B.Tech CSE (AI & ML) · Woxsen University, Hyderabad**
*I turn ideas into things people notice.*

![HTML](https://img.shields.io/badge/HTML5-1d1719?style=for-the-badge&logo=html5&logoColor=ecbcbc)
![CSS](https://img.shields.io/badge/CSS3-4b2c3d?style=for-the-badge&logo=css&logoColor=ecbcbc)
![JavaScript](https://img.shields.io/badge/Vanilla_JS-a3505c?style=for-the-badge&logo=javascript&logoColor=fff)
![GSAP](https://img.shields.io/badge/GSAP-1f4a52?style=for-the-badge&logo=greensock&logoColor=fff)
![No build step](https://img.shields.io/badge/build_step-none-b9822f?style=for-the-badge)

[**🚀 Deploy your own**](https://vercel.com/new/clone?repository-url=https://github.com/jainangel2101/Portfolio) ·
[**💼 LinkedIn**](https://www.linkedin.com/in/angel-jain-646019383/) ·
[**🐙 GitHub**](https://github.com/jainangel2101)

<img src="docs/screens/01-hero.jpg" alt="Hero: Hi, I'm Angel" width="100%" />

</div>

---

## 📖 Contents

- [The idea](#-the-idea)
- [Take the tour](#-take-the-tour) (click each stop to expand)
- [How the page flows](#-how-the-page-flows)
- [Things to try](#-things-to-try)
- [Secrets](#-secrets)
- [Edit the content](#%EF%B8%8F-edit-the-content)
- [Run it locally](#-run-it-locally)
- [Project structure](#-project-structure)

---

## 💡 The idea

Most portfolios are a list. This one is a **scrapbook**: a plum-and-gold book on a desk, with one coloured tab for each side of Angel's world. Every interaction leans into the same handmade, paper-and-ink feel: handwritten notes, washi tape, polaroids, sticky notes, boarding passes and a letter you seal in an envelope.

| | Chapter | What's inside |
|:-:|---|---|
| 🟣 | **The AI Lab** | EV2Grid (LSTM + DQN + TOPSIS for EV charging) and [PXL], AI image forensics |
| 🟢 | **Hackathon Hall** | Udhgam 24-hour hackathon and the "How I hack" playbook |
| 🔴 | **The Stage** | Research poster presentation and moments on stage |
| 🟡 | **Marketing Studio** | 🚧 Under construction: campaigns and brand stories coming soon |

---

## 🗺️ Take the tour

<details open>
<summary><b>01 · Loading screen and hero</b>: a split-flap board, a cut-out portrait and a pull chain</summary>
<br/>

The page opens with a fanned deck of chapter cards while **"Angel Jain"** is handwritten stroke by stroke. Then the scrapbook cover swings open onto the hero.

- **Split-flap role board**: "I am a…" flips letter by letter like an airport departures sign: *AI & ML Student → Creative Thinker → Researcher → Hackathon Kid → Storyteller*.
- **Cut-out portrait** in a blush arch, with handwritten notes and stickers that drift with your mouse.
- **Live greeting and clock** in Hyderabad time ("Good evening from Hyderabad").

<img src="docs/screens/01-hero.jpg" alt="Hero" width="100%" />
</details>

<details>
<summary><b>02 · Night mode</b>: pull the ♡ chain</summary>
<br/>

A gold chain with a heart charm hangs from the top of the page. **Pull it** and the lights go down: the whole site switches to a dark theme and a string of fairy lights twinkles across the top. Your choice is remembered for next time.

<img src="docs/screens/02-night.jpg" alt="Night mode with fairy lights" width="100%" />
</details>

<details>
<summary><b>03 · The scrapbook</b>: hover a tab to peek, click to open</summary>
<br/>

A 3D scrapbook sits on a desk with a coffee ring, washi tape, a pencil and a sticky note. **Hover a tab** and a polaroid slides up out of the pages. **Click it** and the cover swings open, then the chapter grows out of that tab to fill the screen.

<img src="docs/screens/03-scrapbook.jpg" alt="Scrapbook with tabs" width="100%" />
</details>

<details>
<summary><b>04 · Chapters</b>: taped photos, sticky-note stats and stacking pages</summary>
<br/>

Each chapter is its own page in the tab's colour. Projects sit on paper spreads that **stack on top of each other as you scroll**: taped polaroids or a laptop mockup on the left; the story, sticky-note stats and sticker tags on the right. Every chapter ends with a big link to the next one, and the browser **back button** closes the book.

<img src="docs/screens/04-chapter.jpg" alt="The AI Lab chapter" width="100%" />
</details>

<details>
<summary><b>05 · My story</b>: a departures board you scroll through</summary>
<br/>

"Now boarding." The journey is an airport departures board. As you scroll, the board **flips** to the next stop, earlier stops change to `DEPARTED`, and a **boarding pass** for each stop slides in.

<img src="docs/screens/05-journey.jpg" alt="Departures board journey" width="100%" />
</details>

<details>
<summary><b>06 · The ability card</b>: a holographic trading card</summary>
<br/>

Click **✦ My ability card** in the hero. After a "shuffling the deck" loading bar, a gold trading card spins in over a field of floating sparks.

- **Hover** to tilt it: the rainbow foil follows your cursor.
- **Drag** to spin it, with momentum.
- **Double-click** to flip it to the gold "AJ" emblem on the back.

<img src="docs/screens/06-card.jpg" alt="Ability card" width="100%" />
</details>

<details>
<summary><b>07 · Write me a letter</b>: the contact form is a letter</summary>
<br/>

Instead of a form, visitors write on lined paper: *"Dear Angel, …"*, then sign off *"Love, [name]"*. Press **Seal & send** and the letter folds into an envelope, gets a stamp and flies off the screen.

<img src="docs/screens/07-letter.jpg" alt="Letter contact form" width="100%" />
</details>

---

## 🧭 How the page flows

```mermaid
flowchart TD
    L["✦ Loader<br/>deck fans out · name is handwritten"] --> C["📕 Cover swings open"]
    C --> H["👋 Hero<br/>split-flap roles · cut-out portrait"]
    H -->|pull the ♡ chain| N["🌙 Night mode + fairy lights"]
    H -->|✦ My ability card| A["🃏 Holographic trading card"]
    H --> S["📒 Scrapbook on the desk"]
    S -->|tab 01| T1["🟣 The AI Lab"]
    S -->|tab 02| T2["🟢 Hackathon Hall"]
    S -->|tab 03| T3["🔴 The Stage"]
    S -->|tab 04| T4["🟡 Marketing Studio"]
    T1 --> T2 --> T3 --> T4 --> T1
    S --> J["✈ Departures board journey"]
    J --> W["✉ Write me a letter"]
    W --> F["Footer + signature"]
```

---

## ✅ Things to try

Tick them off as you go (GitHub saves the ticks in your own fork):

- [ ] Watch the loader write Angel's name
- [ ] Wait for the flip board to cycle through all 5 roles
- [ ] Pull the ♡ chain for night mode
- [ ] Hover each scrapbook tab to peek inside
- [ ] Open a chapter, then press your browser's back button
- [ ] Scroll through the departures board until it says `BOARDING` on the last stop
- [ ] Spin the ability card and double-click to flip it
- [ ] Seal and send a letter
- [ ] Open the site on your phone

---

## 🤫 Secrets

<details>
<summary>Spoiler: click only if you give up</summary>
<br/>

- Type **`angel`** anywhere on the page (not in a text box) and it rains hearts.
- The greeting in the hero changes with the time of day in Hyderabad, and stays up late with you after midnight.
- Every chapter has a direct link: `#/tab/ai-lab`, `#/tab/hackathons`, `#/tab/the-stage`, `#/tab/marketing`.
- Press **Esc** to close the menu, a chapter or the ability card.

</details>

---

## ✏️ Edit the content

Everything Angel might want to change lives in **one file**: [`js/data.js`](js/data.js). No build step, just save and refresh.

<details>
<summary><b>Change the email, socials or rotating roles</b></summary>

```js
email: "angel@example.com",          // the letter opens a pre-filled email to this address
socials: [
  { label: "GitHub",    url: "https://github.com/jainangel2101" },
  { label: "LinkedIn",  url: "https://www.linkedin.com/in/angel-jain-646019383/" },
  { label: "Instagram", url: "" },    // empty = hidden
],
roles: ["AI & ML Student", "Creative Thinker", "Researcher", "Hackathon Kid", "Storyteller"],
```
</details>

<details>
<summary><b>Add a project to a chapter</b></summary>

Add an item to a tab's `items` list. `frame` can be `"polaroid"` or `"laptop"`.

```js
{
  kicker: "AI · Computer vision",
  title: "My new project",
  tagline: "One line that makes people curious.",
  body: "What it does, how you built it and why it matters.",
  stats: [["95%", "accuracy"], ["3", "teammates"]],
  tags: ["Python", "PyTorch"],
  image: "assets/my-project.webp",
  frame: "polaroid",
  caption: "handwritten caption ✦",
}
```
</details>

<details>
<summary><b>Add a stop to the journey</b></summary>

```js
{ code: "INT", when: "SUM 2026", board: "INTERNSHIP", title: "AI intern at …", where: "Company, City", body: "What you worked on." }
```
`when` shows up to 8 characters and `board` up to 10 on the flip board.
</details>

> **Placeholders to replace:** the email, the journey dates (`JUL 2025`, `SEM 02`…), the "Woxsen '29" sticker in `index.html`, the Marketing chapter and the Instagram link. The ability-card skill ratings are just for fun.

---

## 💻 Run it locally

```bash
git clone https://github.com/jainangel2101/Portfolio.git
cd Portfolio
python -m http.server 5173
```

Then open **http://localhost:5173**. Any static server works.

**Deploy:** import the repo on [Vercel](https://vercel.com/new/clone?repository-url=https://github.com/jainangel2101/Portfolio) (framework preset **Other**, no build command), or turn on GitHub Pages for the `main` branch.

---

## 🗂️ Project structure

```
Portfolio/
├── index.html          # page structure: hero, scrapbook, journey, letter, overlays
├── css/style.css       # all styles, day + night themes
├── js/
│   ├── data.js         # ✏️ all of Angel's content
│   ├── app.js          # loader, hero, split-flap board, night mode, cursor
│   └── sections.js     # scrapbook, chapters, journey, ability card, letter, menu
├── assets/             # photos (WebP) and the cut-out portrait
└── docs/screens/       # screenshots for this README
```

<details>
<summary><b>Built with</b></summary>

- Plain HTML, CSS and JavaScript, no framework and no build step
- [GSAP](https://gsap.com) + ScrollTrigger for animation, [Lenis](https://lenis.darkroom.engineering) for smooth scrolling (both from a CDN)
- Fonts: Playfair Display, Instrument Sans, Caveat and JetBrains Mono (Google Fonts)
- Respects **reduced motion**: with it turned on, animations are skipped and everything still works

</details>

---

<div align="center">

Made with curiosity &amp; ♡ by **Angel Jain**

</div>
