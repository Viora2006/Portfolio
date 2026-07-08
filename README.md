# Tyler Carrasco Portfolio

A clean, modern React + Vite portfolio site for a computer science student/software developer. It is a static frontend app with no backend, database, or paid libraries.

## Run Locally

```bash
npm install
npm run dev
```

Vite will print a local URL, usually `http://localhost:5173`.

## Build

```bash
npm run build
```

The production build is created in `dist/`.

## Deploy to Vercel

1. Push this project to GitHub.
2. Import the repository in Vercel.
3. Use the default Vite settings:
   - Framework Preset: `Vite`
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Deploy.

## Edit Portfolio Data

Edit project cards and skill groups in:

```text
src/App.jsx
```

Look for the `projects`, `skillGroups`, and `experiences` arrays near the top of the file.

## Add Screenshots

Place screenshots in:

```text
screenshots/
```

The current imported screenshot files are:

```text
screenshots/projectSentielPage.png
screenshots/promptLangPreview.png
screenshots/HouseZPreview.png
screenshots/neuralnetworkpreview.png
```

The design still looks polished if these files are missing.
