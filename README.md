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

## Still to do

Add `lab.yaml`, following the Coditas Lab documentation.
