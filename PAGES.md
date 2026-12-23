# OVR Static

[Open the lineup creator](https://arlind9.github.io/ovr-static/)

Choose a formation for each team. Filter by player position or search by name. On a desktop, drag an available player into a matching slot. The team averages update as you fill the lineup. Reloading the page clears the selections.

The browser requests the roster from the Google Sheet configured in the app. The sheet must be readable by visitors. The generated site does not bundle a snapshot of the roster.

## Refresh the published app

GitHub Pages serves the root of the `main` branch. Run the following from the repository root with a maintained Node.js installation.

```sh
cd overall-lineup
npm ci
npm run build:pages
```

Commit the generated root `index.html` and referenced `pages-assets/` files together with any source changes. The publishing build uses relative asset links and leaves the rest of the repository in place. Run `npm run dev` in the nested project for local development.
