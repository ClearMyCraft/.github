# Contributing to Clear My Craft

Thanks for helping build honest, privacy-first open-source cleaners! Bug reports, cleanup rules, translations, documentation improvements, and code pull requests are welcome from anyone.

## Pick a Project

Each app has its own build instructions and local contributor guide:

- [**ClearMyMac**](https://github.com/ClearMyCraft/ClearMyMac) (macOS · Swift 6) — [`CONTRIBUTING.md`](https://github.com/ClearMyCraft/ClearMyMac/blob/main/CONTRIBUTING.md)
- [**ClearMyWindows**](https://github.com/ClearMyCraft/ClearMyWindows) (Windows · .NET 8 / WPF) — [`CONTRIBUTING.md`](https://github.com/ClearMyCraft/ClearMyWindows/blob/main/CONTRIBUTING.md)
- [**ClearMyiPhone**](https://github.com/ClearMyCraft/ClearMyiPhone) (iOS · Swift 6) — [`CONTRIBUTING.md`](https://github.com/ClearMyCraft/ClearMyiPhone/blob/main/CONTRIBUTING.md)
- [**ClearMyAndroid**](https://github.com/ClearMyCraft/ClearMyAndroid) (Android · Kotlin / Compose) — [`CONTRIBUTING.md`](https://github.com/ClearMyCraft/ClearMyAndroid/blob/main/CONTRIBUTING.md)

Interested in upcoming **Linux** or **Android TV** editions? Check the [roadmap](https://clearmycraft.com/roadmap) and join [GitHub Discussions](https://github.com/ClearMyCraft/ClearMyMac/discussions).

## Five Safety Rules

Every Clear My Craft app touches real user files. Every pull request must follow these five rules:

1. **Always ask first.** Scanners only inspect and explain. Nothing is deleted until the user reviews and confirms it.
2. **Keep removals recoverable.** Move files to the OS Trash, Recycle Bin, Recently Deleted, or local quarantine first whenever the platform supports it.
3. **Never touch sensitive or system data.** Stay out of OS system folders, keychains, SSH/GPG keys, passwords, licenses, and personal documents.
4. **Stay offline by default.** Never add analytics, telemetry, crash beacons, or background network calls. Any optional network feature (such as an opt-in app update checker) must be off by default and clearly labeled.
5. **Test safely.** Include unit tests for new rules, and capture any committed UI screenshots in synthetic `--demo` mode so no personal filenames ever appear in the repo.

## Code of Conduct & License

- Please follow our [Code of Conduct](CODE_OF_CONDUCT.md).
- All Clear My Craft apps are licensed under **GPL-3.0-or-later**. By submitting a pull request, you agree to license your contribution under the same terms.
