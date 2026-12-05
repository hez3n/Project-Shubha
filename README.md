<div align="center">

# 🎙️ Shubha

**AI-powered Bangla reading fluency assessment for primary schools**

*প্রতিটি শিশু পড়তে পারবে — Every child will be able to read.*

[Live Mockup](https://hez3n.github.io/Project-Shubha/) · [Pitch Deck](#) · [Video Pitch](#)

![Status](https://img.shields.io/badge/status-Round%201%20mockup-orange)
![License](https://img.shields.io/badge/license-MIT-blue)
![SDG](https://img.shields.io/badge/UN%20SDG-4.1.1-c5192d)
![Category](https://img.shields.io/badge/Aethermind%202026-Edtech-red)

</div>

---

## 📌 The Problem

In Bangladesh, many children move through primary school without learning to read fluently, and the gap often goes unnoticed until it is hard to close. A teacher with 40+ students has no fast, objective way to check who can read, who is struggling, and *why*. Listening to each child one by one takes hours and the results depend on who is listening.

Without regular measurement, struggling readers are found late, help comes too late, and schools and NGOs cannot report reliable literacy outcomes.

## 💡 Our Solution

**Shubha** turns a phone into a reading assessor.

1. A child reads a short, grade-levelled Bangla passage aloud into the app.
2. Shubha listens, compares what was read against the passage, and in under a minute returns:
   - **Words Correct Per Minute (WCPM)** and accuracy %
   - A **colour-coded passage** showing every misread, skipped, or hesitated word
   - An **error breakdown** by Bangla-specific pattern: যুক্তবর্ণ (conjuncts), কার (vowel signs), ফলা, look-alike letters
   - A **reading level** for the child's grade
3. Teachers see a **class dashboard**: who is on track, who needs help, which error patterns are most common, and progress over time.
4. The app **recommends the next passage** targeting each child's weakest pattern.

## ✨ Key Features

| Feature | Description |
|---|---|
| 🎤 Read-aloud assessment | Record in the browser on any phone or laptop |
| 📊 Fluency scoring | WCPM, accuracy, and grade-level benchmarks |
| 🔍 Bangla error taxonomy | Character-level analysis of *why* a word was misread |
| 🧑‍🏫 Teacher-in-the-loop | Low-confidence words are flagged for the teacher to confirm, not silently guessed |
| 🏫 Class dashboard | Level distribution, error heatmaps, per-student trends |
| 📚 Adaptive practice | Next-passage recommendations by level and weakness |

## 🧠 How It Works (Planned Architecture)

```mermaid
flowchart LR
    A[Child reads passage<br/>Browser recorder] --> B[Audio pipeline<br/>16 kHz mono]
    B --> C[Bangla speech recognition<br/>word timestamps + confidence]
    C --> D[Bangla text normalisation]
    D --> E[Alignment engine<br/>transcript vs. passage]
    E --> F[Error classifier<br/>substitution · omission · insertion<br/>self-correction · hesitation]
    F --> G[Bangla error taxonomy<br/>যুক্তবর্ণ · কার · ফলা · look-alikes]
    G --> H[Scoring<br/>WCPM · accuracy · level]
    H --> I[Teacher dashboard &<br/>passage recommender]
```

**Speech recognition is only one input.** The core of Shubha is our own logic built around it:

- **Bangla text normalisation:** Unicode NFC, hasant (্) and conjunct variants, ড়/ঢ় encodings, punctuation and digits
- **Word-level alignment** between the expected passage and the recognised speech
- **Error classification** using timing (pauses, repeats) and confidence scores
- **Character-level diagnosis** of substituted words into Bangla-specific error types
- **Grade-wise levelling** and **adaptive passage recommendation**

## 🛠️ Tech Stack (Planned)

| Layer | Technology |
|---|---|
| Frontend | Next.js, Tailwind CSS (Bangla-first UI) |
| Backend | FastAPI (Python) |
| Database & Storage | Supabase (PostgreSQL + object storage) |
| Speech Recognition | Bangla ASR model, chosen by benchmark at build start (candidates: Bangla fine-tuned Whisper, Whisper large-v3, Google Speech-to-Text bn-BD) |
| Deployment | Vercel (frontend), Render / Railway / Hugging Face Spaces (backend) |

## 🌍 UN SDG Alignment

**Target 4.1:** *By 2030, ensure that all girls and boys complete free, equitable and quality primary and secondary education leading to relevant and effective learning outcomes.*

**Indicator 4.1.1:** *Proportion of children achieving at least a minimum proficiency level in reading.*

Shubha makes this indicator **measurable at classroom level**. Every assessment produces a proficiency data point, so schools and NGOs can track the share of children reaching minimum reading proficiency over time.

## 💼 Business Model

- **B2B / B2NGO subscription:** priced per student per year for schools, NGO education programmes and coaching centres
- **Free teacher tier:** limited assessments per month to drive adoption
- **Programme reporting:** aggregated, anonymised literacy reports for NGOs and funders tracking learning outcomes

## 🔒 Privacy & Child Safety

- Recordings of children are collected **only with parent or school consent**
- Audio is **deleted after scoring**; only scores and error data are kept
- Student data is visible only to that student's teacher and school

## 🗺️ Project Status & Roadmap

> **Current stage: Round 1, static frontend mockup.**
> In line with Aethermind 2026 rules, this repository contains only the static UI mockup and documentation until **11 December 2026, 12:00 PM**. All backend, database, and AI code will be written during the official build window.

- [x] Problem research and teacher interviews
- [x] Graded Bangla passage set (levels 1–5)
- [x] Static frontend mockup (record → result → dashboard)
- [ ] Speech recognition benchmark and audio pipeline
- [ ] Alignment engine and WCPM scoring
- [ ] Bangla error taxonomy
- [ ] Teacher dashboard and passage recommender
- [ ] Field test with real classrooms (with consent)
- [ ] Demo Day: 21 December 2026

## 🚀 Getting Started

```bash
# Clone the repository
git clone https://github.com/hez3n/Project-Shubha.git
cd Project-Shubha

# Setup instructions for the real product will be added as it is built
```

**Live mockup:** https://hez3n.github.io/Project-Shubha/ (deployed with GitHub Pages from the `gh-pages` branch, which holds the contents of `mockup/`).

**Run the static mockup locally** (plain HTML/CSS/JS, no install needed):

```bash
cd mockup
python -m http.server 8000   # then open http://localhost:8000
```

Start at `index.html` (welcome / login). Use the **demo buttons** to jump in as a student or a teacher.
The mockup uses sample data only. Speech recognition and scoring are **simulated** — no audio is recorded and no AI runs.

## 👥 Team

| Name | Role | University |
|---|---|---|
| _Member 1_ | Speech / ML | _University_ |
| _Member 2_ | Backend | _University_ |
| _Member 3_ | Frontend | _University_ |
| _Member 4_ | Product & Research | _University_ |

## 🤖 AI & Third-Party Tool Disclosure

As required by Aethermind 2026 rule 7.2, all AI tools, external APIs, and open-source tools used in this project are listed here. This list is kept up to date throughout the build.

| Tool | Used for |
|---|---|
| Claude (Anthropic) | Assisted with drafting documentation (this README), project planning, and the static UI mockup (HTML/CSS/JS, inline SVG characters) |
| Google Fonts: Baloo Da 2, Hind Siliguri | Bangla typography in the mockup (loaded from Google Fonts CDN, SIL Open Font License) |
| _Speech recognition model / API_ | _To be filled in after the build-start benchmark_ |
| _Other libraries and APIs_ | _To be listed as they are added_ |

Any image or video created fully by AI is clearly labelled as AI-generated.

## 📄 License

This project is open source under the [MIT License](LICENSE).

---

<div align="center">

Built for **Aethermind 2026: The National Innovation Challenge**
hosted by BRAC University Computer Club (BUCC)

</div>
