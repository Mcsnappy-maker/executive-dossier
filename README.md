# Signal Deck

Signal Deck is a private, high-end command centre for operators managing multiple inboxes, brands, and social channels from one workspace.

## Current scope

- `Today`, `Inbox`, `Create`, `Channels`, and `Library` views
- `Workspace -> Channels -> Accounts` information architecture
- Attention Board, Channel Pulse, Draft + Queue, and right-rail operator tools
- A dark editorial dashboard direction for the standalone product shell

## Stack

- Next.js 15
- TypeScript
- CSS design tokens in `app/globals.css`

## Run locally

```powershell
npm.cmd install
npm.cmd run dev
```

Build for production:

```powershell
npm.cmd run build
npm.cmd run start
```

## Notes

This repository now contains the standalone Signal Deck product shell. Connector logic, OAuth flows, data sync, and Supabase-backed persistence can be layered on next without inheriting the previous project model.

## Leadership dossier quality checks
Run `npm ci`, `npm run lint`, `npm run typecheck`, `npm test` and `npm run build` before release. The GitHub Actions pull-request workflow runs the same checks.

The downloadable CV is available at `/Mark_OHare_Leadership_CV_2026.pdf`. The **Print / Save as PDF** action uses the browser print dialog and is separate from the supplied downloadable PDF.

Before public release, verify qualification titles and SCQF levels, attribution of claims, responsive screenshots, print output and the downloadable PDF. Legacy stylesheet cleanup is intentionally deferred until visual regression checks can be completed.

## Editorial finishing pass

The first case study (CERT) is intentionally featured while Lifelink and Kelloch remain supporting evidence. The duplicate animated skills ticker has been removed; existing restrained hero/scroll motion remains unchanged.

Every CV download targets the supplied four-page `/Mark_OHare_Leadership_CV_2026.pdf`. There is no secondary detailed download. The legacy print stylesheet remains for readers who choose to print the webpage; it is not the primary PDF experience.
