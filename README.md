# Ask Krishna

Guidance for everyday troubles from Krishna, Rama, Shiva, Devi or a Guru, over abstract three.js art.

## Run

    ANTHROPIC_API_KEY=your-key npm start      # then open http://localhost:3000

Without a key the app still runs, matching teachings by English keywords.

## Settings (environment variables)

| Name | Default | Purpose |
|---|---|---|
| ANTHROPIC_API_KEY | none | Needed for AI answers. Set it as a secret, never commit it. |
| MODEL | claude-sonnet-5-6 | Model used for answers |
| PORT | 3000 | Port to listen on |
| REQUESTS_PER_MINUTE | 30 | Cap across all users |

Health check: `GET /health`

The app does not store or log conversations. Questions are sent to the Anthropic API to write answers.
Source summaries were written by AI from memory and need checking by someone who knows the texts.

## Deploy on Coditas Lab

`lab.yml` tells the lab how to build and start the app.

1. On https://lab.coditas.net click **New app** and pick this repo, branch `main`.
2. Set `ANTHROPIC_API_KEY` on the app's Variables tab. Changes take effect on the next deploy.
3. Deploy. Later pushes to `main` deploy again automatically.

The lab puts no login in front of apps, so anyone with the address can use this one and spend the API key's
credit. `REQUESTS_PER_MINUTE` limits the rate but not the total. Set a spend limit on the key, or add Potato sign-in.
