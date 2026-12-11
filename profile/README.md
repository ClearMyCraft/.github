<div align="center">

<a href="https://clearmycraft.com">
  <img src="https://raw.githubusercontent.com/ClearMyCraft/.github/main/assets/brand/clearmycraft-logo-1024.png" width="136" height="136" alt="Clear My Craft 3D hexagonal crystal crest">
</a>

# Clear My Craft

**Capable, free, open-source system cleaners with a signature liquid-glass interface.**<br>
100% local execution, Trash-first safety, zero telemetry, and open to contributors around the world.

<p>
  <a href="https://clearmycraft.com"><img alt="Website: clearmycraft.com" src="https://img.shields.io/badge/website-clearmycraft.com-7a5af8?style=flat-square"></a>
  <a href="https://github.com/ClearMyCraft/ClearMyMac/releases"><img alt="Releases on GitHub" src="https://img.shields.io/badge/downloads-GitHub%20Releases-10b981?style=flat-square&logo=github"></a>
  <img alt="Privacy: 100% Local · Zero Telemetry" src="https://img.shields.io/badge/privacy-100%25%20local%20%C2%B7%20zero%20telemetry-2563eb?style=flat-square">
  <img alt="License: GPL-3.0-or-later" src="https://img.shields.io/badge/license-GPL--3.0--or--later-374151?style=flat-square">
</p>

<p>
  <a href="https://clearmycraft.com"><b>clearmycraft.com</b></a> ·
  <a href="https://clearmycraft.com/clearmymac"><b>ClearMyMac</b></a> ·
  <a href="https://clearmycraft.com/roadmap"><b>6-Platform Roadmap</b></a> ·
  <a href="https://clearmycraft.com/brand"><b>Brand &amp; Press Kit</b></a> ·
  <a href="https://github.com/ClearMyCraft/ClearMyMac/discussions"><b>Community Discussions</b></a>
</p>

</div>

<br>

<table>
  <tr>
    <td width="25%" valign="top">
      <h3>🔒 100% Local</h3>
      Every scanner runs exclusively on your device. Zero telemetry, zero accounts, zero ad SDKs, zero network calls.
    </td>
    <td width="25%" valign="top">
      <h3>🗑️ Trash-First Safety</h3>
      Nothing is removed without showing you first and receiving explicit confirmation, using native OS Trash wherever possible.
    </td>
    <td width="25%" valign="top">
      <h3>💎 Native &amp; Fast</h3>
      Crafted natively for each operating system — starting with a ~5.5 MB universal Swift 6 app on macOS, not a 300 MB web wrapper.
    </td>
    <td width="25%" valign="top">
      <h3>🌍 Built Together</h3>
      System cleaners touch people's most personal machines. Every predicate, path rule, and CI build lives in the open.
    </td>
  </tr>
</table>

## The Clear My Craft Lineup

Every utility in the Clear My Craft family shares the same aurora liquid-glass design language, composable predicate architecture, and unbreakable cleanup safety contract — swapping only the outer 3D device frame and native OS engine underneath.

| | Product | Platform & Stack | What it's for | Status | Links |
| :---: | :--- | :--- | :--- | :--- | :--- |
| <img src="https://raw.githubusercontent.com/ClearMyCraft/.github/main/assets/brand/clearmymac-logo-mark.png" width="36" height="36" alt="ClearMyMac"> | **ClearMyMac** | macOS 14+ · Swift 6 & SwiftUI (`arm64` + `x86_64`) | System junk & caches, app uninstaller (`~/Library` leftovers), Space Lens disk map, startup/performance & live menu bar health | **Shipping Now** | [GitHub](https://github.com/ClearMyCraft/ClearMyMac) · [Releases](https://github.com/ClearMyCraft/ClearMyMac/releases) · [Web](https://clearmycraft.com/clearmymac) |
| <img src="https://raw.githubusercontent.com/ClearMyCraft/.github/main/assets/brand/icon-windows.svg" width="36" height="36" alt="Clear My Windows / PC"> | **Clear My Windows / PC** | Windows 11 · Native Desktop | Honest PC cleanup: temp & installer caches, Win32/MSIX leftover detection, startup impact inspector & interactive disk treemap | **Open Call · Roadmap** | [Spec & Roadmap](https://clearmycraft.com/roadmap#windows) |
| <img src="https://raw.githubusercontent.com/ClearMyCraft/.github/main/assets/brand/icon-linux.svg" width="36" height="36" alt="Clear My Linux"> | **Clear My Linux** | Linux Desktop & CLI | Safe cleanup with dry-run previews for journal logs, orphaned package/Flatpak/Snap caches, container layers & `~/.cache` toolchains | **Open Call · Roadmap** | [Spec & Roadmap](https://clearmycraft.com/roadmap#linux) |
| <img src="https://raw.githubusercontent.com/ClearMyCraft/.github/main/assets/brand/icon-android.svg" width="36" height="36" alt="Clear My Android"> | **Clear My Android** | Android · Native Kotlin / Compose | Zero-network antidote to ad-riddled Play Store cleaners: residual cache sweep, orphaned APKs & duplicate media finder | **Open Call · Roadmap** | [Spec & Roadmap](https://clearmycraft.com/roadmap#android) |
| <img src="https://raw.githubusercontent.com/ClearMyCraft/.github/main/assets/brand/icon-iphone.svg" width="36" height="36" alt="Clear My iPhone"> | **Clear My iPhone** | iOS · Swift & SwiftUI | 100% on-device duplicate burst grouping, oversized video & screenshot clutter sweep, and local storage lens — zero cloud uploads | **Open Call · Roadmap** | [Spec & Roadmap](https://clearmycraft.com/roadmap#iphone) |
| <img src="https://raw.githubusercontent.com/ClearMyCraft/.github/main/assets/brand/icon-android-tv.svg" width="36" height="36" alt="Clear My Android TV"> | **Clear My Android TV** | Android TV & Google TV | Living-room D-pad UI built to reclaim tight 8–32 GB TV flash storage from runaway streaming caches & stale sideloaded APKs | **Open Call · Roadmap** | [Spec & Roadmap](https://clearmycraft.com/roadmap#android-tv) |

## Come Build With Us — Worldwide

Whether you write **Swift, Rust, Kotlin, C++, or C#**, design 3D icons, audit filesystem security, write tests, or translate interfaces into your native language, you are welcome here:

1. **🧹 Expand Scanner & Leftover Rules:** Add safe, unit-tested developer and application cache predicates to [`ClearMyMac`](https://github.com/ClearMyCraft/ClearMyMac/blob/main/CONTRIBUTING.md) (`JunkScanning` & `UninstallerScanning`), or [propose a cleanup rule](https://github.com/ClearMyCraft/ClearMyMac/issues/new/choose).
2. **🛠️ Ship Core Roadmap Features:** Help build open-engine malware signature scanning, scheduled background scans, Finder extensions, and macOS Shortcuts actions in [`ClearMyMac/ROADMAP.md`](https://github.com/ClearMyCraft/ClearMyMac/blob/main/ROADMAP.md).
3. **🌐 Localization & Accessibility:** Translate Clear My Craft apps into every language and script, polish VoiceOver/screen-reader flows, and verify RTL layouts.
4. **🚀 Pioneer a New OS Platform:** Help co-architect **Clear My Windows / PC**, **Clear My Linux**, **Clear My Android**, **Clear My iPhone**, or **Clear My Android TV** — introduce yourself in [Discussions](https://github.com/ClearMyCraft/ClearMyMac/discussions) and review the [Platform Roadmap](https://clearmycraft.com/roadmap).

## Five Unbreakable Cleanup Safety Laws

Every repository under `ClearMyCraft` enforces the same five engineering rules:

- **01 · Confirm Everything:** Never delete a byte without showing the user what was found and receiving explicit confirmation.
- **02 · Trash First:** Move files to the native OS Trash / Recycle Bin rather than unlinking permanently whenever possible.
- **03 · Respect OS Boundaries:** Stay strictly out of SIP and system-protected OS directories, credentials, keychains, and user documents.
- **04 · Offline by Law:** Zero analytics, zero crash beacons, zero network permissions or calls during scanning and cleanup.
- **05 · Tested Predicates & Synthetic Demo Screenshots:** Every scanner rule ships with unit tests, and repository screenshots are captured exclusively in synthetic `--demo` mode — never from a real user's personal disk.

---

<div align="center">
  <a href="https://clearmycraft.com"><img src="https://raw.githubusercontent.com/ClearMyCraft/.github/main/assets/brand/clearmycraft-logo-tight-1024.png" width="30" height="30" alt="Clear My Craft"></a><br>
  <sub><a href="https://clearmycraft.com"><b>clearmycraft.com</b></a> · Independent free &amp; open-source software organization · Licensed under GPL-3.0-or-later</sub>
</div>
