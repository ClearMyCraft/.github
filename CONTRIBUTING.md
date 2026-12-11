# Contributing to Clear My Craft

Thank you for helping build capable, honest, privacy-first open-source system cleaners! Contributors from every country, background, and experience level are welcome.

## Where to Start

- **macOS (`ClearMyMac`):** Check [`ClearMyCraft/ClearMyMac`](https://github.com/ClearMyCraft/ClearMyMac) and its repo-specific [`CONTRIBUTING.md`](https://github.com/ClearMyCraft/ClearMyMac/blob/main/CONTRIBUTING.md) and [`ROADMAP.md`](https://github.com/ClearMyCraft/ClearMyMac/blob/main/ROADMAP.md).
- **Upcoming Platforms (`Clear My Windows / PC`, `Clear My Linux`, `Clear My Android`, `Clear My iPhone`, `Clear My Android TV`):** Read the platform specs at <https://clearmycraft.com/roadmap> and start or join an architecture thread in [GitHub Discussions](https://github.com/ClearMyCraft/ClearMyMac/discussions).

## Five Unbreakable Cleanup Safety Laws

System cleaners operate on people's real disks. Every pull request across every Clear My Craft repository must uphold these five rules:

1. **Never delete without explicit user confirmation.** Scanners only inspect and classify; cleanup happens only after the user reviews and confirms.
2. **Trash / Recycle Bin first.** Move items to the native OS Trash / Recycle Bin rather than permanently unlinking whenever the platform supports it.
3. **Never touch OS-protected or sensitive user data.** Stay strictly away from system integrity directories, keychains, browser passwords/cookies (unless explicitly requested inside a dedicated privacy tool with clear warnings), SSH/GPG keys, licenses, and personal documents.
4. **100% local — zero telemetry.** Never add analytics SDKs, crash beacons, update trackers, or network calls during scans.
5. **Unit-tested predicates & synthetic demo screenshots.** New scanner rules must include unit tests, and UI screenshots must be taken exclusively in synthetic `--demo` mode — never exposing personal filenames or paths.

## Brand & Visual Identity

Our official transparent RGBA brand assets and device-frame scaling guidelines are documented at <https://clearmycraft.com/brand>.

## License

Unless stated otherwise in a specific repository, Clear My Craft software is licensed under the **GNU General Public License v3.0 or later (`GPL-3.0-or-later`)**. By submitting a contribution, you agree to license your work under the repository's open-source license.
