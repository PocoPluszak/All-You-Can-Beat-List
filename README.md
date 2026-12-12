# All You Can Beat List

A Geometry Dash demon list website in the style of Pointercrate and AREDL. It's plain HTML, CSS and JavaScript, with no build step and no dependencies.

**Features**

- Ranked levels split into Main, Extended and Legacy tabs
- Search by level, creator or verifier
- Click a level to see its ID, minimum percentage and records
- Player leaderboard worked out from the records
- Light theme by default, with a dark mode toggle that remembers your choice

The data in `js/data.js` is placeholder data. Swap in your own.

## Running it

Open `index.html` in a browser. That's it.

## Putting it online with GitHub Pages

1. Push this folder to a GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, pick `main` and `/ (root)`, then save.

The site will be live at `https://<your-username>.github.io/<repo-name>/` after a minute or so.

## Editing the list

All levels live in `js/data.js`. The array is ordered by difficulty, and each level has a `rank`, so keep those in order when you move things around. See the comment at the top of that file for what each field does.

Tier cut-offs and the points formula are at the top of `js/app.js` (`MAIN_LIMIT`, `EXTENDED_LIMIT` and `getPoints()`).

## Project structure

```
index.html      page shell
css/style.css   styles and light/dark themes
js/data.js      level and record data
js/app.js       rendering, scoring and theme toggle
```

## What it doesn't do

The site is static, so nobody can submit records through it. To add a record, edit `js/data.js` and push the change. Handling submissions, accounts or moderation would need a backend.
