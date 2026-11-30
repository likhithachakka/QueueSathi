# QueueSathi

A voice-first hospital information prototype for Telugu, Hindi and English speakers. It uses sample data only; it does not connect to real hospitals or create real appointments.

## Requirements
- Node.js 20+ and npm
- Optional: Docker Desktop

## Run locally
```bash
npm install
npm --prefix server install
npm --prefix client install
npm run dev
```
Open the Vite URL printed in the terminal (usually http://localhost:5173).

## Run with Docker
```bash
docker compose up --build
```
Open http://localhost:3000.

## Features
- Spoken language-choice prompt on first launch; Telugu, Hindi and English are available
- Step-by-step token booking with spoken confirmation before a demo token is created
- Token tracking by speaking the token number or using a large on-screen number pad
- Large microphone, repeat/speaker, slow-speech, back, help and staff-assistance controls
- Browser speech recognition and speech synthesis where supported
- Touch-based hospital and department choices when speech recognition is unavailable
- High-contrast and larger-text settings, semantic controls and screen-reader labels
- Demo token booking and status using in-memory sample data
- No API keys or external AI services required

## Demo API
- `GET /api/health` — service health
- `GET /api/hospitals` — sample hospital list
- `POST /api/tokens` — create a demo token
- `GET /api/tokens/:tokenId` — look up a demo token
- `GET /api/tokens/:tokenId/status` — retrieve demo token status and queue estimate

API validation and errors use JSON responses. Token data is held in memory, contains no patient name, and is cleared when the server restarts.

## Important limitations
- Token numbers and waiting times are simulated and reset when the server restarts.
- Browser speech recognition support varies by browser and device. Microphone permission and a secure context (localhost or HTTPS) may be required.
- Speech output also depends on browser/device support and may be restricted by autoplay settings. QueueSathi reports unavailable voice features and keeps touch-based choices available; users can also ask hospital reception for help.
- The staff-assistance option gives spoken directions to the hospital reception/help desk. It does not place a call or contact staff.
- Only Telugu, Hindi and English are currently offered. Translations and speech quality vary by device; QueueSathi does not claim BHASHINI integration.
- This prototype does not provide medical advice, diagnoses, emergency triage, or real hospital integration.

## Accessible demo flow
1. On first launch, QueueSathi speaks the available language choices when browser speech output works. Tap a language to continue; the speaker button repeats its name.
2. Choose **Book a token** or **Track a token** with the large touch buttons, or use the microphone where browser speech recognition is available.
3. Booking asks for a hospital and then a department, one at a time. QueueSathi speaks a final confirmation before creating the demo token.
4. To track a token, select the saved token or enter its digits with the large number buttons. No typing is required.
5. If voice features are unavailable or the instructions are unclear, use the touch controls or ask the hospital reception/help desk. The staff option does not contact anyone.

## GitHub submission checklist
1. Create a public GitHub repository.
2. Upload the project files (do not upload `node_modules`).
3. Confirm `docker-compose.yml` is at the repository root.
4. Test `docker compose up --build`.
5. Record a public or unlisted YouTube demo under 3 minutes.
6. Export the pitch deck as a text-searchable PDF.
