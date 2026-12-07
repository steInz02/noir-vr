# NØIR — Beyond Reality

A responsive, single-page reservation simulation for Web Programming Laboratory Activity 3. The fictional concept presents NØIR as a physical VR destination with three dimensions, reception and check-in, equipment preparation, private experience chambers, sanitation, and a waiting lounge.

## Run locally

1. Extract this folder and open it in Visual Studio Code with **File → Open Folder**.
2. Open `index.html` in a browser, or install the VS Code **Live Server** extension and choose **Open with Live Server**.
3. Choose a future date, a time, a dimension, and a guest count. The page creates a demonstration access pass in the browser; it does not create a real booking.

No build step, framework, database, payment processor, or server is required. Google Fonts are optional; the page has local fallback fonts.

## Project files

```text
noir-vr-ready/
├── index.html
├── style.css
├── script.js
├── README.md
├── ACTIVITY-3-GUIDE.md
└── assets/
    └── images/
```

## Reservation behavior

- Required name, email, dimension, date, time, and guest count fields.
- The browser checks email format and required values.
- Past dates are blocked.
- Dimension capacity is checked: The Void (2), Eclipse (4), Obsidian (6).
- An invalid count displays a helpful message and leaves the entered values in the form.
- A valid submission displays an on-page access pass with the visitor's name, dimension, date, time, guest count, and a generated demonstration code.

## Images and equipment note

Images in `assets/images/` are individual concept visuals made for this fictional venue. Modern commercial headsets are visual references only. NØIR is not affiliated with or sponsored by PICO, Meta, HTC, Apple, or another hardware maker. The access pass and reservations are simulated.

## Publish with GitHub Pages

Keep `index.html` at the repository root. Commit and push the files to your GitHub repository, then open **Settings → Pages** and select **Deploy from a branch**, branch `main`, folder `/(root)`, and **Save**. Wait for publishing to finish and use the **Visit site** link shown there. For this repository, the intended URLs are:

- Source: <https://github.com/steInz02/noir-vr>
- Intended live site: <https://steinz02.github.io/noir-vr/> (this address returned a GitHub Pages 404 when checked on December 7, 2026)

Check the live URL in a private browser window after deployment. If you publish from a different account or repository, use the URL shown in that repository's Pages settings.
