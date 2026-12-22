# Safety standard

Every Clear My Craft app follows these rules. Each app repository has a `.claude/rules/safety.md` that says how they apply on its platform. When an app and this page disagree, the stricter rule wins, and the other one gets fixed.

People run these apps on the only copy of their photos, projects and messages. A cleaner that misses 5 GB is a small disappointment. A cleaner that removes the wrong file has failed.

## 1. Ask first

- Scanning only looks. Nothing is moved, changed or deleted before the person has seen the items and said yes.
- The question says how many items, how large, and where they go. If a step cannot be undone, it says so.
- Unattended runs, such as a scheduled scan, only prepare a preview.

## 2. Keep it recoverable

- Use the system's own safety net: Trash, Recycle Bin, Recently Deleted. Where there is none, the app keeps its own.
- Delete for good only when the person chose that, or for items already in the Trash.
- When a file is replaced, for example by a compressed one, the new file is complete before the original is moved.
- Restoring never overwrites a file that is already there.

## 3. Select with care

An item may be selected in advance only when the system or an app rebuilds it without the person noticing.

- Never select in advance: chats, attachments, blurry photos, videos, large files, backups, archives, model weights, saved AI conversations, leftovers of apps that seem to be gone, or projects with unsaved Git changes.
- Photos that look alike are not copies. Select one in advance only when it matches the best shot directly, was taken within 10 seconds of it, and is not a favorite.
- A folder name proves nothing. `tmp` and `cache` folders have held saved chats and installed plugins. Check the vendor's documentation and link it in the pull request.
- Doubt counts as a no. When a check fails, times out or lacks a permission, do not select the item.
- Never offer the last copy of a file as a duplicate.

## 4. Never touch

System folders, password stores, keys (SSH, GPG, certificates) and licenses. Shared folders such as Documents, Pictures or a whole browser profile are never removed as one item; a file inside them only when the person picked it.

An exclusion the person set protects the item, everything inside it, and the folders around it.

One place in each app removes files, and it checks this list last. Never add a second way.

## 5. Work offline

- No analytics, accounts, ads or crash reporting.
- A feature that needs the network is off until the person turns it on or starts it, says whom it contacts, and sends nothing about the person or their files.
- The iPhone and Android apps have no such feature at all.

## 6. Tell the truth

- Say why each item is listed, in words a person who does not program understands.
- Count what was removed, not what was selected. Moving to the Trash does not free space yet, so do not say "freed".
- Mark an estimate as an estimate. If a scan saw only part of the device, say how much.
- No fear: no invented problems, no red warnings about ordinary files, no countdowns.

## 7. Prove it

- Every rule that code can check has a test, and the tests work in a temporary folder with made-up files.
- Demo mode shows sample data and reads or changes nothing real. Screenshots come from demo mode.
- Something went wrong anyway? Treat a wrongly removed file like a security problem and follow [SECURITY.md](SECURITY.md).
