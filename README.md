# Anonymous GitHub Pages site for SpaPE

This package contains an anonymous website for the paper:

**SpaPE: Spatial Positional Encodings for Spatially Aware Video Generation**

## Included structure
- 20 placeholder entries in `videos.js`
- 10 videos under `normal`
- 10 videos under `reverse`
- anonymous wording suitable for paper submission

## What you need to edit
Open `videos.js` and replace each empty `videoUrl` with a direct video URL.

Example:
```js
{ title: "Normal 01", model: "SpaPE", category: "normal", notes: "SpaPE result video.", videoUrl: "https://.../video01.mp4", poster: "" }
```

## Deploy on GitHub Pages
1. Create a public GitHub repository.
2. Upload the contents of this folder.
3. Go to **Settings -> Pages**.
4. Choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`.
6. Save.

Your site will appear at:
`https://YOUR_USERNAME.github.io/REPO_NAME/`

## Anonymity reminder
For anonymous review, avoid adding:
- author names
- affiliations
- personal homepages
- lab names
- dataset pages that reveal identity
- repository names tied to your identity
