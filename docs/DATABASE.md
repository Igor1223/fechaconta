# Banco de dados

Entidades planejadas:

- `users`: id, name, email único, password_hash, is_active, timestamps.
- `clients`: id, user_id, name, phone, email, notes, timestamps.
- `budgets`: id, user_id, client_id, number, title, description, status, subtotal_cents, discount_cents, total_cents, valid_until.
- `budget_items`: id, budget_id, description, quantity, unit_price_cents, total_cents.
- `service_orders`: id, user_id, client_id, budget_id, title, description, status, scheduled_at, completed_at.
- `transactions`: id, user_id, client_id, service_order_id, type, category, description, amount_cents, due_date, paid_at.
- `subscriptions`: id, user_id, plan, status, provider, provider_subscription_id, current_period_end.

Todas as entidades de negócio serão isoladas por proprietário e indexadas por usuário/data. Migrações Alembic serão usadas para evolução do schema.
