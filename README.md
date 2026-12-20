# Hydrotech Apps

Home screen for Ipoh Hydrotech Engineering's in-house web apps. Daniel keeps this one icon on his iPhone and opens every app from it.

GitHub Pages serves the site from the root of `main`:

https://hydrotech3386.github.io/iht-apps/

## Add it to an iPhone home screen

1. Open the link above in Safari.
2. Tap the Share button.
3. Tap **Add to Home Screen**.
4. Leave the name as **Hydrotech Apps** and tap **Add**.

The icon is a blue square with a water drop and the letters IHT. It opens full screen, without Safari's address bar. Tap a tile to open that app.

## Add an app later

Adding an app is a one-line change. Open `index.html` and add one line to the `APPS` list near the top of the file:

```js
{ name: "Tool Name", description: "Short description", href: "https://example.com/", icon: "wrench" },
```

`icon` can be `invoice`, `service`, `project`, `energy`, `claim`, or `wrench`. An emoji works too, for example `icon: "🔧"`.

Commit and push to `main`. GitHub Pages updates the live page. No other file needs to change.

Project Schedule is retired. It was merged into Project Management and is not listed here.

## Files

- `index.html` — the launcher
- `xmas.js` and `xmas.css` — date-limited Christmas theme (21–28 Dec 2026, Malaysia time). It turns itself off after that window. Use `?xmas=1` or `?xmas=0` to preview it.
- `manifest.json` — home-screen name, colours, and full-screen display
- `icons/apple-touch-icon.png` — 180×180 iPhone icon
- `icons/icon-192.png` and `icons/icon-512.png` — manifest icons
- `icons/favicon-32.png` — browser tab icon
