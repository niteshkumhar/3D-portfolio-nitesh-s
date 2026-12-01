# Nitesh Kumhar — Data Science & AI Portfolio

A personal portfolio built with React, TypeScript, Vite, GSAP/ScrollTrigger, Lenis, and Tailwind CSS. It features a light/dark theme switch, a framed portrait, resume-based project and education details, a scroll-responsive skills carousel, and a Netlify Forms contact form.

## Run locally

```sh
npm install
npm run dev
```

Run the production checks with `npm run build` and `npm run lint`.

## Personal assets

- The portrait image is at `public/images/nitesh-cutout.png`.
- The resume download is served from `public/Nitesh-Kumhar-Resume.pdf`.
- Resume-derived portfolio content is in `src/components/ui/sections/`.
- Add a project's GitHub repository URL to its `githubUrl` field in `src/components/ui/sections/ProjectsSection.tsx`. The project card displays a **VIEW SOURCE** link when that field is non-empty.
- The contact form uses Netlify Forms; deploy the site to Netlify and enable form-submission email notifications in the Netlify dashboard. In local development, it shows a mailto fallback instead of reporting a false success.

Update the portfolio sections and links when adding new projects, certificates, or contact details. Project metrics are limited to figures stated in the supplied resume.
