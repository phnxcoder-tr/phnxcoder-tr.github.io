# PHNXCODER personal website

A responsive, single-page portfolio for GitHub Pages. Built with plain HTML, CSS and JavaScript — no build tools or frameworks required.

## Publish at `https://phnxcoder-tr.github.io`

1. Create a public GitHub repository named **`phnxcoder-tr.github.io`**.
2. Upload the contents of this folder (not the enclosing folder) to the repository root.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
5. After GitHub Pages finishes deploying, visit `https://phnxcoder-tr.github.io`.

## Personalize before publishing

Open `script.js` and set:

```js
const SITE_CONFIG = {
  discordInvite: "https://discord.gg/your-real-invite",
  email: "your-public-email@example.com"
};
```

If you do not want to publish an email address, leave it empty. The page will show a reminder instead.

## Edit the content

- `index.html` — all visible text, profile sections and social links.
- `styles.css` — colors, layout, responsive design and visual effects.
- `script.js` — interactive nebula background, mobile navigation and your Discord/email links.
- `assets/favicon.svg` — browser tab icon.

The profile intentionally describes skills as areas being explored, not professional qualifications. Replace or remove any section that does not represent you.
