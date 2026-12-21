# Shared project handoff

**Project:** Charles Butler Books — https://www.charlesbutlerbooks.com/  
**Project owner:** Charles Butler  
**Last updated:** 2026-12-21  
**Status:** Collaboration workflow and Amazon link improvements merged (PR #1); free Bible resource section added for review; translation files pending.

## Existing site

- `index.html`: English author homepage and book catalog, including a Free Bible & Christian Resources section linking to the BSB reader and publisher's free downloads.
- `shop/index.html`: bookshop; keep the catalog links consistent with the homepage.
- `zh/index.html`: Simplified Chinese edition and free PDF/EPUB downloads. Preserve this existing page.
- `assets/style.css` and `assets/`: shared visual design and media.
- `downloads/`: existing Chinese PDF and EPUB.
- `.github/workflows/publish-downloads.yml`: uploads files in `downloads/` to the v1 release when those files change on main. The Chinese page has a release URL and local download fallback.

## Amazon product links

Use direct `https://www.amazon.com/dp/<ASIN>` links rather than search-result URLs.
- The Half Inch Before Eternity: `B0HVYQV44W` (previously used in author outreach; independent live Amazon validation pending).
- Stay Safe, Stay Silent: existing direct link `B0HV9J23QJ`.
- The Ledger of Small Mercies: existing direct link `B0HW6D2PJ6`; alternate ASIN `B0HV8VM69F` appeared in prior outreach. Confirm which format to feature.
- The Dark Fifty: existing direct link `B0HVFPQJRT`.
- Check each live listing against the KDP Bookshelf before adding format-specific buttons. Do not label a generic product link as a specific format without confirmation.

## Translation rollout — pending assets and approval

Seven additional editions of The Half Inch Before Eternity are planned, in addition to the existing Simplified Chinese edition. The author reports final PDFs and EPUBs with linked contents and valid EPUB navigation. Verify the actual files before integrating or publishing them.

| Edition | HTML lang | Direction | Required assets |
|---|---|---|---|
| Hindi | hi | ltr | PDF, EPUB, cover |
| Arabic | ar | rtl | PDF, EPUB, cover |
| Cantonese (Traditional characters) | yue-Hant-HK | ltr | PDF, EPUB, cover |
| Turkish | tr | ltr | PDF, EPUB, cover |
| Thai | th | ltr | PDF, EPUB, cover |
| Vietnamese | vi | ltr | PDF, EPUB, cover |
| Farsi | fa | rtl | PDF, EPUB, cover |

Expected filenames: `Half Inch Before Eternity - <Language>.pdf`, `Half Inch Before Eternity - <Language> Ebook.epub`, and `Half Inch Before Eternity - <Language> Ebook Cover 1600x2560.jpg`. The downloadable asset names may be normalized consistently for web use if needed; ensure all links match the actual paths. Only deploy approved files.

## Next steps

1. Charles provides or authorizes access to the final translation package and confirms the Amazon format-specific links if desired.
2. Assign a single owner for the translation integration branch; the other assistant reviews the proposed changes.
3. Add the approved editions, accurate native-language blurbs and covers, with working download links and RTL support. Preserve the Chinese edition and existing design.
4. Validate mobile/desktop layout, all links, assets, EPUB/PDF integrity, and release downloads. Obtain Charles's approval before merging.
5. After deployment, test the live website and record the outcome here.

## Handoff log

- 2026-12-21 — ChatGPT inspected the existing repository structure and identified the current Amazon search links. Proposed this shared collaboration workflow and a direct Half Inch product link. No translation asset was published.
- 2026-12-21 — ChatGPT added a Free Bible navigation link and resource section on a separate branch at Charles's request. External BSB reader, download page, and public-domain licensing page were verified. No book editions or translation assets were changed.
