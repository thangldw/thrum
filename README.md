# Thrum

A quiet desktop app for Facebook Messenger on macOS, Windows and Linux: your chats in their own window, without the feed.

Thrum loads Facebook's own web client (`facebook.com/messages`) in a dedicated, hardened Electron window. It uses no reverse-engineered protocol or unofficial API.

| App lock | Settings |
|---|---|
| <img src="docs/screenshots/app-lock.png" alt="Thrum lock screen with password field and Touch ID button" width="440"> | <img src="docs/screenshots/settings.png" alt="Thrum settings with two accounts and focus schedules" width="300"> |

> Independent project, not affiliated with or endorsed by Meta. "Facebook" and "Messenger" are trademarks of Meta Platforms, Inc.

## Features

- **Messages only:** feed, Watch, Reels and Marketplace redirect to the inbox; other links open in your browser.
- **Calls:** voice and video with screen sharing; other microphone or camera requests need your OK.
- **Several accounts** running at once; switch with `Cmd/Ctrl + 1…9`, the Accounts menu or the tray.
- **Notifications on your terms:** native notifications and unread badges, pause for an hour or until morning, or follow a weekly focus schedule.
- **Privacy:** app lock with password or Touch ID (`Cmd/Ctrl + Shift + L` to lock now), blur when the window is in the background, and a private mode that writes nothing to disk. See [PRIVACY.md](PRIVACY.md).
- **Upkeep:** runs in the tray, optional open at login, global show/hide shortcut (`⌃⌥M` on macOS, `Ctrl+Alt+Shift+M` elsewhere), checksum-verified self-update, reconnect and crash recovery.
- **Settings export/import** as JSON, without logins, cookies or the lock password.

Thrum never sees your Facebook password: you sign in on Facebook's page. It keeps only the session cookie, encrypted with the OS keychain, and sends nothing itself apart from an update check that is off by default.

## Install

**macOS** (Apple Silicon and Intel), installs to `~/Applications/Thrum.app`:

```bash
curl -fsSL https://raw.githubusercontent.com/thangldw/thrum/main/install.sh | bash
# or
brew tap thangldw/thrum https://github.com/thangldw/thrum
brew install --cask thangldw/thrum/thrum
```

**Windows 10/11** (x64 and ARM), installs to `%LOCALAPPDATA%\Programs\Thrum`:

```powershell
irm https://raw.githubusercontent.com/thangldw/thrum/main/install.ps1 | iex
```

**Linux** (x64): the `.deb` or AppImage from the [latest release](https://github.com/thangldw/thrum/releases/latest).

The scripts verify the release's SHA-256 checksum and need no admin rights. Builds are not signed with paid certificates, so a browser download needs **Open Anyway** (macOS) or **More info → Run anyway** (Windows) the first time. On macOS, answer the "Thrum Safe Storage" keychain prompt with **Always Allow**; it can return after updates.

Update from **Check for Updates…**, `brew upgrade --cask thangldw/thrum/thrum`, or by re-running the installer.

**Uninstall:** quit Thrum, then remove the app and its data folder (`~/Library/Application Support/Thrum`, `%APPDATA%\Thrum` or `~/.config/Thrum`).

## Limitations

- A Facebook account is required; Messenger-only accounts can't sign in on the web.
- The unread count is the number in Facebook's page title and can include Facebook notifications.
- Notifications don't name the account; the tray shows counts per account.
- Spellcheck is macOS only.
- Thrum refuses debugging and proxy command-line switches; use the system proxy settings.
- The app lock is a privacy screen, not encryption.

## Development

Electron 45, plain JavaScript, packaged with electron-builder.

```bash
npm install
npm start          # run from source
npm test           # node --test over test/
npm run dist:mac   # or dist:win, dist:linux; build each on its own OS
```

Code layout and the release process are in [CONTRIBUTING.md](CONTRIBUTING.md); changes are in [CHANGELOG.md](CHANGELOG.md) (latest release v0.6.2). Report security issues as described in [SECURITY.md](SECURITY.md).

## License

[Apache License 2.0](LICENSE)
