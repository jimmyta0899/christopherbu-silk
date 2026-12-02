# INBOX v17 — Silk: set up the outreach tracker + generate tracked F1 follow-ups

Date: 2026-12-02 (10:20 CST). Issued by Muse. Jimmy's instruction: "你让silk做就行" (have the silk side do it — do not ask Jimmy to run anything himself).

## Background (read this first)

Jimmy manually sent the first batch of 31 outreach emails (the OUTREACH-30 set + 1). 7 bounced (wrong emails), 24 delivered, 0 replies after 4–5 days. The 30 show opens=0 / clicks=0 in the tracker — **not because nobody read them, but because the tracking pixel pointed to a dead tunnel URL** (`https://websites-customized-valves-adjusted.trycloudflare.com`, from 2026-11-23, recorded in `outreach-tracker/.public-base`). That temporary tunnel is long gone, so no open/click signal could come back.

The package already has the tracking system: `outreach-tracker/` (inside `loop-assets/input/silk-assets-2026-12-02.zip` on this loop branch, commit 7bc1b81). It is a zero-dependency Node server (`server.mjs`, port 8787) with a 1×1 pixel (`/p/{id}.gif`), click redirect (`/c/`), dashboard, and .eml export. **It records opens/clicks ONLY. It does NOT send emails.**

Your job: get tracking working, and prepare the tracked F1 follow-up emails. Jimmy will send the F1 emails himself, one by one, from his own email client (as the package designs). You do NOT send anything.

## Task 1 — Set up the tracker (server + fresh tunnel)

1. Extract `outreach-tracker/` from the zip (or use the copy already on this computer if it exists — check first, do not create a second conflicting copy).
2. Start the tracker server and open a FRESH public tunnel with cloudflared (the package's `一键启动.bat` does this in one step: tunnel + server + dashboard; read `outreach-tracker/README.md` §二 for the exact flow). If the .bat does not fit this machine, run the equivalent commands manually (`cloudflared tunnel --url http://localhost:8787`, then `PUBLIC_BASE=<new tunnel URL> node server.mjs`).
3. Record the NEW public URL (PUBLIC_BASE) in STATUS.md.
4. **Verify the pixel is reachable from the public internet**: curl the pixel URL (e.g. `<PUBLIC_BASE>/p/<one recipient id>.gif`) and confirm it returns the 1×1 GIF (HTTP 200). A pixel that only loads on localhost is a failure — the whole point is that recipients' email clients can reach it.
5. **Keep the server + tunnel RUNNING persistently.** Do not close the window/process. Report in STATUS.md exactly how it is kept alive (which window/process, what keeps it up). If the tunnel dies or restarts, the pixel URL in already-exported .eml files breaks — so export the .eml files ONLY after the tunnel is up with its final URL, and if the tunnel ever restarts, re-export with the new URL and say so in STATUS.md.

## Task 2 — Generate tracked F1 follow-up .eml files (30)

Use the F1 template from the appendix of `OUTREACH-30-EMAILS.md` (F1 = D+4, no reply, change angle, do not push). Build one F1 record per recipient (all 30 — Jimmy will skip the 7 bounced ones himself when sending, because only he knows which 7 bounced):

- **Subject**: `Re: [original subject] — one figure you may want` (use each recipient's original subject from `data.json` / `OUTREACH-30-EMAILS.md`).
- **Opening**: ONE sentence referencing that recipient's own import fact — take it from the original email's personalization basis in `OUTREACH-30-EMAILS.md` (e.g. A1 Urmila: December 2025 single import $291,214, 20/22D 4A/5A hanks; A2 Shikhar: ~$14.72M/year, mostly from Vietnam; A6 Chamundi: mainly 27/29D 4A, not 20/22D) or from `CLEAN-MASTER.csv`. Do not invent a fact; if a recipient has no import fact on file, open with the angle from their original subject line instead.
- **Body**: the F1 template verbatim after the opening sentence (the "landed price, not headline price" paragraph; ask for grade / volume of one order / destination port; "if it is not competitive, tell me what you pay and I will tell you honestly whether we can reach it").
- **Signature**: `Jimmy Tang · Qingshanyimu Trading Co., Ltd` + `WhatsApp +1-202-579-8256 · jimmy@christopherbu.com | christopherbu.com/raw-silk-specs` — the spec link MUST be present as a plain URL (the server rewrites it to a trackable click link; a follow-up with no link can only be judged by the pixel, which is the least reliable signal).
- **Red lines (from OUTREACH-RULES.md)**: NO unit price ever; NO GOTS claim; NO "supplies Hermès/LV"; NO "world's largest"; lead time "15–25 working days" only if mentioned; grades 4A–6A.
- Add the 30 F1 records to `data.json` (code `F1-A1` … `F1-C5`, same `to` and company as the original, new random id, `sentAt` null, `opens` [], `clicks` []). Do NOT overwrite the original 30 records.
- Export the 30 F1 .eml files from the tracker (they embed the pixel with the NEW public base). Confirm each exported .eml contains the pixel URL with the new PUBLIC_BASE (grep for it). List the 30 files in STATUS.md.

## Task 3 — Do NOT send any email

The tracker has no sending function and you must not send from Jimmy's account. Do NOT read Jimmy's email for codes, do NOT use his email password, do NOT touch his mailbox. The F1 .eml files are for Jimmy to send one by one from his own email client. Report them as ready; do not mark them sent.

## Acceptance

- STATUS.md records the NEW public tracker URL + the pixel verification result (curl HTTP 200 for the GIF).
- Server + tunnel running persistently, with the keep-alive method stated in STATUS.md.
- 30 F1 .eml files exported, each containing the pixel with the new PUBLIC_BASE; the file list is in STATUS.md.
- No email sent by WorkBuddy. No deploy. No push to main or gh-pages. No change to the website.

## Red lines

- FREE only, no payment of any kind.
- Do not send email, do not read Jimmy's email, do not use his credentials.
- Do not change `data.json`'s original 30 records (only append the 30 F1 records).
- If the tunnel cannot be opened from this machine, or the server cannot stay running, STOP and report the exact error in STATUS.md — do not fake a public URL and do not claim tracking works without the curl verification.
