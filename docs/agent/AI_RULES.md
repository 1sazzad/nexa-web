# AI Rules

Last Updated: 2026-06-27 12:07 Asia/Dhaka
Updated By: Human
Project: Nexa
Repo: nexa-web

## Before Starting Any Task

The agent must read:

1. docs/agent/CURRENT_STATUS.md
2. docs/agent/NEXT_TASK.md
3. docs/agent/TASK_LOG.md
4. docs/agent/BLOCKERS.md
5. docs/agent/MASTER_SYNC.md

## Working Rules

- Work only inside this repo.
- Do one small task at a time.
- Do not change unrelated files.
- Do not redesign architecture without approval.
- Do not commit or push.
- Do not touch other repos unless explicitly asked.
- Update documentation after every task.
- Every update must include date and time.
- Use this date/time format: YYYY-MM-DD HH:mm Asia/Dhaka.

## Architecture Rules

- Backend owns business logic.
- Web and Android consume backend REST API.
- API contract comes from FastAPI OpenAPI.
- Do not duplicate backend rules in frontend/mobile.
- Keep changes small and easy to review.

## Master Documentation Rule

Do not edit ../nexa-docs unless the user explicitly asks.

If the task changes architecture, API contract, database schema, roadmap, product scope, naming, or cross-repo integration, write the required master documentation update inside MASTER_SYNC.md.

## Required Final Report

The agent must report:

- What changed
- Files changed
- Tests run
- Issues found
- Next recommended task
