# 🧩 Empty Plugins

> A community-driven plugin registry for **Empty**. Drop in a JSON file, share your plugins, extend your board.

[![Website](https://img.shields.io/badge/website-live-brightgreen?style=for-the-badge&logo=google-chrome)](https://emptyweb.netlify.app/)
[![Docs](https://img.shields.io/badge/docs-Mintlify-blue)](https://empty-ad9a3406.mintlify.app/)
[![License: MIT](https://img.shields.io/badge/license-MIT-green)](#license)

<p align="center">
  <img src="./1.png" width="49%"/>
  <img src="./2.png" width="49%"/>
</p>

---

## About

**Empty Plugins** is a centralized registry that makes it easy to discover, install, and share plugins for **Empty***. Instead of hunting across repos and threads, point your app at one URL and get access to the entire community plugin catalog.

## 📦 Available Plugins

| ID | Name | Author |
|----|------|--------|
| `hello` | Hello Box | Your Name |
| `notes` | Sticky Notes | Community |

## 🚀 Getting Started

### 1. Install a Plugin

Open **Blank Board**, right-click the board to open the **Plugin Manager**, then use the **Discovery** tab. The registry URL is: https://raw.githubusercontent.com/dheeraz101/Empty_Plugins/main/plugins.json

Browse the catalog. Community installs and updates are enabled only after the catalog signature validates against a public key pinned in the core. Manual URL installation remains a separate high-trust path.

## Release and trust policy

- Never overwrite a published plugin artifact. Put each isolated release under `releases/<plugin-id>/<version>/` and assign a new `releaseId` for every change.
- Isolated releases declare API v6, requested capabilities, an immutable release ID, and the SHA-256 SRI digest of the exact artifact bytes.
- Sign the exact bytes of `plugins.json` with the protected maintainer key. Publish the matching `plugins.signature.json` sidecar beside the catalog.
- Catalog signatures authenticate the catalog publisher/key, not each plugin author or the safety of plugin code. Digests verify bytes, not publisher identity.
- Legacy v4/v5 plugins run with page-level access; their permission labels do not confine arbitrary JavaScript.

Signing instructions and key utilities live in the Blank Board [SDK](../SDK/README.md). Keep private signing keys outside this repository. The maintainer public key is pinned in the board core and the signature sidecar is published with the catalog, so manager install and update actions require a valid catalog signature.

### 2. Build Your Own

Check out the **[Documentation](https://empty-ad9a3406.mintlify.app/)** for a full guide on:

- Plugin architecture & lifecycle hooks
- Available APIs and UI components
- Best practices and common patterns
- Debugging and testing your plugin locally

## ➕ Submit Your Plugin

Want to share your plugin? Open a Pull Request!

1. **Fork** this repo
2. **Edit** `plugins.json` — add your entry:

   ```json
   {
     "id": "your-plugin-id",
     "name": "Your Plugin Name",
     "url": "https://raw.githubusercontent.com/your-username/your-repo/main/plugin.js",
     "author": "Your Name"
   }
