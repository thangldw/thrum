# Contributing

## Build and run

Requires Node.js 22 or newer.

```bash
npm install
npm start          # run from source
npm test           # route, module, privacy and updater tests
npm run app:mac    # macOS: just the .app in dist/, fastest for local use
npm run dist:mac   # or dist:win / dist:linux: installers in dist/ (Windows: add --x64 or --arm64)
```

macOS builds need a Mac. A Mac can also build the Windows and Linux files (on Apple Silicon, install Rosetta first: `softwareupdate --install-rosetta`), but start each build once on its own system before releasing it.

## Tests

`npm test` runs everything in `test/` with Node's built-in test runner. There is no CI, so run it before every push.

The tests never start Electron, but `require('electron')` downloads the Electron binary the first time it is needed, once per test file that loads it. Run `node node_modules/electron/install.js` once after `npm install` (or `npm start` once), or set `ELECTRON_OVERRIDE_DIST_PATH` to any folder, so parallel test files do not race to download it.

- `routes.test.js`: which URLs stay in the app, bounce to the inbox, download or open in the browser, and which are call pages.
- `modules.test.js`: settings validation and migration, app-lock password hashing and throttling, Do Not Disturb, focus schedule, update version checks.
- `self-update.test.js`: install detection, and the macOS/Linux and Windows swap helpers run for real against throwaway folders.
- `privacy.test.js`: enforces the claims in [PRIVACY.md](PRIVACY.md). It fails if code runs scripts in Facebook's pages, gives them a preload or IPC, reads cookies, inspects traffic, makes network requests outside `updater.js`, or weakens isolation, permissions, popup and lock rules, fuses, refused switches or the macOS entitlements. Change PRIVACY.md before relaxing a rule.

## How the code is organised

| File | Purpose |
|---|---|
| `src/main.js` | Shell window, sessions and permissions (including the microphone/camera prompt), navigation and popup guards, accounts, menus, wiring |
| `src/account-view.js` | One account: a view with its own session partition, unread count from the title |
| `src/routes.js` | Route policy and call-page detection (pure URL matching) |
| `src/settings.js` | Settings in `settings.json`, validated against a schema on every read |
| `src/tray.js`, `src/dnd.js`, `src/focus.js` | Menu bar/tray icon, pausing notifications, focus schedule |
| `src/lock.js`, `src/password.js` | App lock: scrypt hash, Touch ID, auto-lock, throttling |
| `src/overlay.js`, `src/settings-window.js`, `src/ui/` | The app's own pages: lock and recovery screens, settings window |
| `src/recovery.js` | Reconnect after network failures, reload after crashes and hangs |
| `src/updater.js` | Opt-in update check and checksum-verified release downloads; the only code that uses the network |
| `src/self-update.js` | Installs a downloaded update: install detection, unpack and check, swap helper |
| `src/screen-share.js` | Screen-share source picker for `getDisplayMedia()` |
| `build/entitlements.mac.plist` | macOS hardened-runtime entitlements (JIT, library validation off, microphone, camera) |
| `install.sh`, `install.ps1` | One-line installers |
| `Casks/thrum.rb`, `scripts/packaging.js` | Homebrew cask and winget manifests, regenerated with `scripts/packaging.js` at release time |

Facebook runs in sandboxed, context-isolated views with no preload and no IPC; the app only injects CSS. The app's own pages (lock screen, settings) have their own preloads, and their IPC accepts only a fixed list of actions from their own page. Popups are created hidden and shown only if the frame that opened them is Facebook's; the app lock hides them along with the account views. Microphone and camera are granted without asking only to call windows. Builds enable cookie encryption and disable Electron's Node and inspector entry points with fuses, packaged builds refuse remote-debugging, proxy, DNS-rewrite and certificate-override switches, and macOS builds use the hardened runtime.

### Route policy

All navigation rules are in `src/routes.js`:

- `ALLOWED_PREFIXES`: paths that stay in the app (messaging, calls, login, checkpoint, 2FA, recovery, the photo viewer).
- `FEED_PATHS`, `FEED_PREFIXES`: paths that bounce back to the inbox.
- `downloadTarget()`: attachment URLs that are downloaded, never rendered.
- Anything else opens in the browser.

If a login, security or call step ever ends up in the browser, add its path prefix to `ALLOWED_PREFIXES` and a case to `test/routes.test.js`. If calls start asking for microphone or camera access, their window has moved to a path missing from `CALL_PREFIXES`.

## Releasing

1. In `CHANGELOG.md`, rename `## Unreleased` to the new version and commit.
2. Tag and push:

```bash
npm version patch            # or minor; bumps package.json, commits and tags vX.Y.Z
git push --follow-tags
```

There is no release workflow (removed on 2026-12-18), so releases are built and published by hand:

1. build each platform with `npm run dist:mac`, `npm run dist:win` or `npm run dist:linux` (output in `dist/`), and launch the built app once to catch startup failures;
2. write `SHA256SUMS.txt` for the files (`shasum -a 256 Thrum-* > SHA256SUMS.txt`);
3. publish with `gh release create vX.Y.Z dist/Thrum-* SHA256SUMS.txt --notes-file <notes>`;
4. update `Casks/thrum.rb` on `main` with `node scripts/packaging.js cask X.Y.Z SHA256SUMS.txt` and write winget manifests with `node scripts/packaging.js winget X.Y.Z SHA256SUMS.txt <out-dir>`;
5. install the published release with install.sh or Homebrew to confirm it works.

The tag must match `version` in `package.json`. Use packages pinned in `package-lock.json` (`npx --no-install`) and downloads pinned by version and SHA-256.

Apps from v0.4.0 on find the new release through the in-app updater, which downloads the asset for their platform by its file name (`Thrum-<version>-mac-<arch>.zip`, `-win-<arch>.zip`, `-win-<arch>-setup.exe`, `-linux-x86_64.AppImage`). Keep these names stable.

**winget:** the first submission to [microsoft/winget-pkgs](https://github.com/microsoft/winget-pkgs) is manual (`wingetcreate submit <manifest folder>`, using the manifests attached to the release). Later releases are submitted the same way, from manifests you write locally.

## Pull requests

Keep changes small and focused, add or update tests, and run `npm test` before pushing. Dependencies: the app has no runtime dependencies, and new ones need a strong reason.
