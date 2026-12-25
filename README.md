<p align="center"><img src="build/icon.png" alt="" width="128"></p>

<h1 align="center">Thrum</h1>

<p align="center">Facebook Messenger in its own quiet window, without the feed.<br>For macOS, Windows and Linux.</p>

<p align="center">
  <a href="https://github.com/thangldw/thrum/releases/latest">Download</a> ·
  <a href="PRIVACY.md">Privacy</a> ·
  <a href="CHANGELOG.md">Changelog</a> ·
  <a href="CONTRIBUTING.md">Contributing</a>
</p>

Thrum opens Facebook's own web client (`facebook.com/messages`) in a dedicated, hardened Electron window. It uses no unofficial API, and you sign in on Facebook's page, so Thrum never sees your password.

| App lock | Settings |
|---|---|
| <img src="docs/screenshots/app-lock.png" alt="Lock screen with a password field and a Touch ID button" width="440"> | <img src="docs/screenshots/settings.png" alt="Settings with two accounts and a focus schedule" width="300"> |

## Features

- **Only messages.** The feed, Watch, Reels and Marketplace lead back to your inbox. Other links open in your browser.
- **Calls.** Voice, video and screen sharing.
- **Several accounts at once.** Switch with `Cmd/Ctrl + 1…9`, the Accounts menu or the tray.
- **Notifications when you want them.** Pause for an hour or until morning, or set a weekly focus schedule. Unread counts keep updating.
- **App lock.** Password or Touch ID, after inactivity or right away with `Cmd/Ctrl + Shift + L`.
- **Private when needed.** Blur the window when you switch away, or use private mode, which saves nothing to disk.
- **Runs in the background.** Lives in the tray and can open at login. Show or hide it from anywhere with `⌃⌥M` on macOS or `Ctrl+Alt+Shift+M` elsewhere.
- **Portable settings** (next release). Export and import as JSON, without logins, cookies or the lock password.

## Install

### macOS

Apple Silicon and Intel. With the install script:

```bash
curl -fsSL https://raw.githubusercontent.com/thangldw/thrum/main/install.sh | bash
```

Or with Homebrew:

```bash
brew tap thangldw/thrum https://github.com/thangldw/thrum
brew install --cask thangldw/thrum/thrum
```

If macOS asks about the "Thrum Safe Storage" keychain item, choose **Always Allow**. It protects your session cookie, and the question can return after an update.

### Windows 10 and 11

x64 and ARM, in PowerShell:

```powershell
irm https://raw.githubusercontent.com/thangldw/thrum/main/install.ps1 | iex
```

### Linux

x64: get the `.deb` or the AppImage from the [latest release](https://github.com/thangldw/thrum/releases/latest).

### Good to know

- The scripts check the download's SHA-256 checksum and need no admin rights. Set `THRUM_VERSION` (such as `v0.6.2`) to install a specific release, or `THRUM_DIR` to change the folder.
- Builds are not signed with paid certificates. If you download one in a browser, choose **Open Anyway** (macOS) or **More info → Run anyway** (Windows) the first time.

## Updating

Choose **Check for Updates…** in the app's menu. **Update now** works for the macOS app, both Windows builds and the AppImage; logins and settings are kept.

With Homebrew, run `brew upgrade --cask thangldw/thrum/thrum`. For the `.deb`, install the newer file. Running the install script again also works.

## Uninstalling

Quit Thrum, then remove the app and its data:

| | App | Data |
|---|---|---|
| macOS | `~/Applications/Thrum.app` | `~/Library/Application Support/Thrum` |
| macOS, Homebrew | `brew uninstall --zap --cask thangldw/thrum/thrum` | removed by the same command |
| Windows | `%LOCALAPPDATA%\Programs\Thrum`, or *Apps & features* if you used `setup.exe` | `%APPDATA%\Thrum` |
| Linux | `sudo apt remove thrum`, or delete the AppImage | `~/.config/Thrum` |

## Limitations

- You need a Facebook account; Messenger-only accounts can't sign in on the web.
- The unread count comes from Facebook's page title, so it can include other Facebook notifications.
- Notifications don't say which account they are for; the tray shows counts per account.
- Spellcheck works on macOS only.
- Command-line proxy and debugging switches are refused. Use the system proxy settings instead.
- The app lock keeps people from looking at your chats on your computer. It does not encrypt them.

## Privacy

Thrum has no analytics and no server. It keeps your Facebook session cookie encrypted with the system keychain, and the only request it makes itself is an update check, off by default. [PRIVACY.md](PRIVACY.md) explains what is stored and how to verify it. To report a vulnerability, see [SECURITY.md](SECURITY.md).

## Development

Plain JavaScript on Electron, with no runtime dependencies. Requires Node.js 22 or newer.

```bash
npm install
npm start          # run from source
npm test
npm run dist:mac   # or dist:win, dist:linux; build each on its own system
```

[CONTRIBUTING.md](CONTRIBUTING.md) covers the code layout, tests and releases.

## License

[Apache License 2.0](LICENSE). Thrum is an independent project, not affiliated with or endorsed by Meta. "Facebook" and "Messenger" are trademarks of Meta Platforms, Inc.
