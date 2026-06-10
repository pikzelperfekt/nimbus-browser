# NimbusNet — macOS app

A native macOS browser for **NimbusNet**, the closed "own internet" inside
[Nimbus OS](https://lumistead.pages.dev/apps/nimbus-os/). Type a `.nim` (or
`.sky`, `.cloud`, `.nova`, `.byte`, `.zone`) domain and it loads the site from
the NimbusNet registry — no real web, just the Nimbus internet.

It's a thin Electron shell around the hosted standalone browser
(`lumistead.pages.dev/apps/nimbus-os/nimbusnet`), so accounts, the domain
registry, and shared sites are all the same as in the full OS — sign in here
and you're the same NimbusNet user.

## Run it

```bash
npm install
npm start
```

## Build a .dmg

```bash
npm run app:build      # signed/notarized if Apple creds are set in env
npm run app:dir        # quick unsigned local build (dist-app/)
```

Output lands in `dist-app/`. For code signing + notarization, set
`APPLE_ID`, `APPLE_APP_SPECIFIC_PASSWORD`, and `APPLE_TEAM_ID`.

## How it works

- `main.js` — creates a native `BrowserWindow` with the macOS hidden-inset title
  bar (the in-page chrome leaves room for the traffic lights) and loads the
  hosted NimbusNet browser. `target=_blank` links open in the system browser.
- The browser UI itself lives in the Nimbus OS repo
  (`browser-os/nimbusnet.{html,css,js}` + `net.js`) and is served from
  Lumistead, so the app and the in-OS browser stay in sync automatically.

## Notes

- Requires an internet connection (NimbusNet is a real shared backend).
- To point at a different deployment, change `NIMBUSNET_URL` in `main.js`.
