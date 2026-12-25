<p align="center"><img src="build/icon.png" alt="Thrum logo" width="112"></p>

<h1 align="center">Thrum</h1>

<p align="center"><b>Messenger without the feed.</b><br>A quiet desktop app for your Facebook chats on macOS, Windows and Linux.</p>

<p align="center">
  <a href="https://github.com/thangldw/thrum/releases/latest"><b>Download</b></a> ·
  <a href="#install">Install</a> ·
  <a href="PRIVACY.md">Privacy</a> ·
  <a href="CHANGELOG.md">Changelog</a>
</p>

<p align="center">
  <img src="docs/screenshots/app-lock.png" alt="Lock screen with a password field and a Touch ID button" width="520">
  <img src="docs/screenshots/settings.png" alt="Settings with two accounts and a weekly focus schedule" width="194">
</p>

## Why Thrum

You open Facebook to answer a message and end up in the feed. Thrum opens only your chats, in their own window. The feed, Watch, Reels and Marketplace lead back to your inbox, and other links open in your browser.

- **Everything you chat with:** messages, voice and video calls, screen sharing.
- **Several accounts** signed in at once. Switch with `Cmd/Ctrl + 1…9`.
- **Quiet hours:** pause notifications for an hour, until morning or on a weekly schedule. Unread counts keep updating.
- **App lock** with a password or Touch ID. Lock right away with `Cmd/Ctrl + Shift + L`.
- **Private mode** that saves nothing to disk, and an option to blur the window when you switch away.
- **Always at hand** in the tray. Show or hide it with `⌃⌥M` on macOS, `Ctrl+Alt+Shift+M` elsewhere.
- **Settings you can move** to another computer as a JSON file, without logins or passwords.

Thrum shows Facebook's own web client, so you sign in on Facebook's page and Thrum never sees your password. It has no analytics and no server. [PRIVACY.md](PRIVACY.md) explains what is stored and how to check it yourself.

## Install

**macOS**, Apple Silicon or Intel:

```bash
curl -fsSL https://raw.githubusercontent.com/thangldw/thrum/main/install.sh | bash
```

or with Homebrew:

```bash
brew tap thangldw/thrum https://github.com/thangldw/thrum
brew install --cask thangldw/thrum/thrum
```

**Windows 10 or 11**, x64 or ARM, in PowerShell:

```powershell
irm https://raw.githubusercontent.com/thangldw/thrum/main/install.ps1 | iex
```

**Linux**, x64: the `.deb` or AppImage from the [latest release](https://github.com/thangldw/thrum/releases/latest).

The scripts verify the download's checksum and need no admin rights.

**The first time you open it**

- Builds are not signed with paid certificates. If you downloaded the app in a browser, choose **Open Anyway** (macOS) or **More info → Run anyway** (Windows).
- If macOS asks about "Thrum Safe Storage", choose **Always Allow**. It protects your session cookie, and the question can return after an update.

## Updating

Choose **Check for Updates…** in the app's menu. It works for the macOS app, both Windows builds and the AppImage, and keeps your logins and settings. With Homebrew, run `brew upgrade --cask thangldw/thrum/thrum`; for the `.deb`, install the newer file.

## Uninstalling

Quit Thrum, then remove the app and its data folder.

| System | App | Data |
|---|---|---|
| macOS | `~/Applications/Thrum.app` | `~/Library/Application Support/Thrum` |
| Windows | `%LOCALAPPDATA%\Programs\Thrum`, or *Apps & features* after `setup.exe` | `%APPDATA%\Thrum` |
| Linux | `sudo apt remove thrum`, or delete the AppImage | `~/.config/Thrum` |

With Homebrew, `brew uninstall --zap --cask thangldw/thrum/thrum` removes both.

## Limitations

- You need a Facebook account. Messenger-only accounts can't sign in on the web.
- The unread count comes from Facebook's page title and can include other Facebook notifications.
- Notifications don't say which account they are for; the tray shows counts per account.
- Spellcheck works on macOS only.
- Thrum uses the system proxy settings and refuses proxy or debugging command-line switches.
- The app lock hides your chats from people at your computer. It does not encrypt them.

## Contributing

Thrum is plain JavaScript on Electron with no runtime dependencies. With Node.js 22 or newer:

```bash
npm install
npm start
npm test
```

[CONTRIBUTING.md](CONTRIBUTING.md) covers the code, builds and releases. Report security problems as described in [SECURITY.md](SECURITY.md).

## License

[Apache License 2.0](LICENSE). An independent project, not affiliated with or endorsed by Meta. "Facebook" and "Messenger" are trademarks of Meta Platforms, Inc.
