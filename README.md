# Nitesh Kumhar

### Data Science · Machine Learning · Computer Vision

Personal portfolio for my work and learning in data science, applied AI, computer vision, and automation. Built to present my background, selected projects, skills, education, and contact details in one responsive experience.

[GitHub](https://github.com/niteshkumhar) · [LinkedIn](https://www.linkedin.com/in/niteshkumhar14/)

---

## Portfolio highlights

- Responsive layout with a light/dark theme switch.
- Interactive portrait and project-card hover effects.
- Smooth scrolling, scroll-triggered reveals, and a skills carousel that responds to scrolling.
- Sections for my introduction, skills, education, certificates, projects, and collaboration enquiries.
- Contact form configured for Netlify Forms.

## Selected projects

| Project | Focus | Technologies |
| --- | --- | --- |
| **PCB-Sentry AOI** | Automated PCB defect inspection; the project reports approximately 98% detection accuracy and uses 1,500 DeepPCB image pairs. | YOLOv8, OpenCV, Flask, SQLite |
| **LinkedIn Autonomous AI Agent** | Human-reviewed workflow for drafting and managing LinkedIn content. *In progress.* | n8n, Gemini, Telegram, Gmail API |
| **Plant Disease Detection** | Image classification with a convolutional neural network. | Python, TensorFlow, Keras |
| **AI Virtual Assistant** | Voice interaction, NLP, and API integrations. | Python, NLP, APIs |
| **ColivSync** | Co-living platform for bookings, budgets, and shared expenses; contributed to backend and APIs as part of a team. | Node.js, Express, SQLite |

Project metrics reflect information from my resume.

## Technology

- React and TypeScript
- Vite
- Tailwind CSS
- GSAP with ScrollTrigger
- Lenis
- Netlify Forms

## Run locally

Use Node.js 22 and npm.

```bash
npm install
npm run dev
```

The development server prints its local URL in the terminal. To run the production checks and preview:

```bash
npm run build
npm run lint
npm run preview
```

## Add project repository links

In `src/components/ui/sections/ProjectsSection.tsx`, add a repository URL to the matching project's `githubUrl` field:

```ts
githubUrl: '[https://github.com/your-user/your-project](https://github.com/niteshkumhar/3D-portfolio-nitesh-s.git)',
```

The project card shows a **VIEW SOURCE** link when this field is set.

## Deploy and contact form

This site is configured for Netlify. Connect the GitHub repository to Netlify and use:

- **Build command:** `npm run build`
- **Publish directory:** `dist`

Enable form detection in Netlify if prompted, then redeploy. The form is named `collaboration`; configure an email notification in Netlify to receive submissions. The local development form does not send messages and instead provides an email fallback.

## Portfolio assets

- Portrait: `public/images/nitesh-cutout.png`
- Resume: `public/Nitesh-Kumhar-Resume.pdf`
- Portfolio sections: `src/components/ui/sections/`
