# Arquitetura FechaConta

App Expo/React Native (Android e iOS) consumindo API REST FastAPI em `/api/v1`. PostgreSQL é a fonte de verdade. O app exige internet nesta primeira versão.

## Domínios
- Identity: cadastro, login, sessão e perfil.
- Clients: cadastro e histórico de clientes.
- Budgets: orçamentos e itens.
- Services: ordens de serviço e agenda.
- Finance: receitas, despesas, pagamentos e relatórios.
- Subscription: planos, limites e cobrança.
- Assistant: apoio opcional de IA.

## Regras
- Todo dado de negócio pertence a um usuário.
- Dinheiro em centavos (inteiro), nunca float.
- Datas persistidas em UTC.
- Validar propriedade do recurso em toda operação.
- Segredos fora do Git; HTTPS em produção.
- Senhas com Argon2; tokens curtos e refresh rotativo.
