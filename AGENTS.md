# Charles Butler Books — collaboration guide

Charles Butler is the project owner and final decision-maker. Claude and ChatGPT contribute as partners to the same website.

## Before starting

1. Read [HANDOFF.md](HANDOFF.md), inspect the latest `main`, and check open pull requests and branch activity.
2. Coordinate task ownership through the handoff and PRs. If a task is already in progress, do not edit the same files without coordinating with Charles.
3. Work from a current base on a short-lived branch named `claude/<task>` or `chatgpt/<task>`. Do not force-push or overwrite another contributor's branch.
4. Preserve the existing design, content, assets, and functioning routes unless Charles requests a specific change. Avoid unrelated rewrites.

## Before requesting publication

- Review the diff and test the affected page(s) at desktop and mobile widths, internal links, images, and downloads. For book links, verify that the title, author and format match the Amazon product page; prefer direct product URLs.
- For translations, verify the exact approved files, navigation, PDF/EPUB links, local-language titles, HTML language/direction, and cover images; Arabic and Farsi require RTL.
- Open a PR for review. Record completed changes, tests, unresolved issues, and the next owner's actions in the handoff or PR. Do not claim that a live change has deployed before checking.
- Charles decides when to merge or publish. Never commit credentials, private notes, or unpublished assets without authorization; the repository is public.
