# Luxe Living Realty

A complete premium commercial real estate website built with React, Vite, JavaScript, Tailwind CSS v4, React Router, Framer Motion, and Lucide React.

## Included pages

- Home
- Properties with search and filters
- Individual property details
- Services
- About
- Insights with category filters
- Individual insight/article pages
- Contact form demo
- 404 page

## Run the project

```bash
npm install
npm run dev
```

Open the local address displayed in the terminal, usually `http://localhost:5173`.

## Production build

```bash
npm run build
npm run preview
```

## Important notes

- This project uses JavaScript and JSX only. There are no TypeScript files.
- The property data is in `src/data/properties.js`.
- The article data is in `src/data/insights.js`.
- The hero video and sample images use remote URLs. Replace them with files in `public/assets/` when you have your final media.
- The contact form currently shows a successful demo state. Connect it to Formspree, EmailJS, Supabase, Firebase, or your own backend for real submissions.
- `public/_redirects` is included so React Router routes work when deployed to Netlify.

## Suggested local asset structure

```text
public/
  assets/
    videos/
      hero.mp4
    properties/
      property-1.jpg
      property-2.jpg
```

A local public asset is referenced like this:

```jsx
<img src="/assets/properties/property-1.jpg" alt="Property" />
```

## Important: how to open the project

Do **not** double-click `index.html` and do not use the VS Code Live Server extension. This is a Vite application and must run through Vite:

```bash
npm install
npm run dev
```

Then open the local address displayed in the terminal, usually `http://localhost:5173`.

If you previously installed the broken copy, delete the `node_modules` folder and `package-lock.json`, then run `npm install` again before starting the project.
