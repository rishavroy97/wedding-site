# Rishav & Titas

Open `index.html` directly to preview. No server or dependencies are needed to view the invitation.

## Editing

Edit the HTML sections in `templates/`. Run `node build.mjs` here to regenerate `index.html` and `style.css`. Run `node build.mjs --check` to verify both files without writing. The builder uses only Node’s built-in modules.

Keep the approved opening banner unchanged unless Rishav and Titas request a revision. The build checks the banner template, its CSS and couple illustration against `banner.lock.json`. Preserve that baseline. Shared styles and scripts can still affect the banner. Scope future styles to the section being edited, such as `#events`, and check the preview after shared changes.

The page order is in `build.mjs`. Theme rules live in `palettes.css` and interactive behaviour lives in `invite.js`.

## Theme and artwork

Alta Red opens by default. Turn on Light mode in the header for Original Ivory. The switch resets on a fresh visit. Edit templates/themes.html for the control. The garlands and resort drawing are assets/garlands.svg and assets/resort-sketch.svg. Keep their filenames when replacing the artwork.
