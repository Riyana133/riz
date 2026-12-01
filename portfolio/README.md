# Riyana — Personal Portfolio

A premium personal portfolio website built with **React** and **Tailwind CSS**.

## Tech Stack

- React 18
- Tailwind CSS 3
- Vite 5
- Lucide React (icons)

---

## Getting Started

### Prerequisites

Install [Node.js](https://nodejs.org/) (v18 or later recommended).

### Install & Run

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

Then open **http://localhost:5173** in your browser.

### Build for Production

```bash
npm run build
npm run preview    # preview the production build locally
```

---

## Customisation Guide

### Add Your Projects

Open `src/components/Projects.jsx` and edit the `projects` array at the top of the file.
Each project has:
- `title` — project name
- `description` — 2–3 sentence summary
- `tags` — technology labels
- `github` — GitHub URL (or `null`)
- `live` — live demo URL (or `null`)

### Add Your Resume

1. Export your resume as a PDF.
2. Name it `resume.pdf`.
3. Place it inside the `public/` folder.
4. The **Download Resume** button will serve it automatically.

### Update LinkedIn

Open `src/components/Contact.jsx` and replace the `href: '#'` placeholder
in the LinkedIn entry with your actual LinkedIn profile URL.

---

## Sections

| # | Section | Description |
|---|---------|-------------|
| 1 | Home | Hero with animated particle canvas |
| 2 | About | Intro, traits, quick stats |
| 3 | Education | Degree info and SGPA bars |
| 4 | Skills | Categorised skill cards |
| 5 | Projects | Editable project cards |
| 6 | Achievements | Awards and recognition |
| 7 | Resume | Download section |
| 8 | Contact | Email, GitHub, LinkedIn |
| 9 | Footer | Links + attribution |

---

Designed and developed by **Riyana**.
