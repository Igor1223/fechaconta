# FechaConta

Gestão profissional para trabalhadores autônomos — Android e iOS.

## Stack
- Mobile: Expo + React Native + TypeScript
- API: Python + FastAPI
- Banco: PostgreSQL
- Migrações: Alembic
- CI: GitHub Actions para preparação de APK Android

## Estrutura inicial
- `mobile/`: aplicativo multiplataforma com navegação, telas iniciais e temas claro/escuro.
- `backend/`: API FastAPI, endpoint de saúde e teste automatizado.
- `docs/`: arquitetura, modelo de dados e roadmap.
- `.github/workflows/`: automação inicial de compilação Android.

## Estado
Versão 0.1.0 — fundação e interface inicial. Login e cadastro ainda são protótipos visuais; a autenticação real, persistência, CRUDs, integrações e testes de ponta a ponta serão implementados nas próximas etapas.

## Desenvolvimento
Consulte `docs/ARCHITECTURE.md`, `docs/DATABASE.md` e `docs/ROADMAP.md`.
