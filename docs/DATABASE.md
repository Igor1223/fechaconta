# Persistência da versão 0.2.0
O aplicativo móvel utiliza SQLite local (fechaconta.db), criado automaticamente no primeiro início.

- clients: nome, telefone, e-mail e observações.
- budgets: descrição, valor em centavos e situação.
- transactions: descrição, tipo (receita/despesa), valor em centavos e data.

Valores monetários são armazenados em centavos para evitar erros de ponto flutuante.

## Limites desta versão
Os dados ficam somente no aparelho. Ainda não há sincronização em nuvem, recuperação de senha, autenticação de servidor, exportação de backup no aplicativo ou compartilhamento entre dispositivos. Faça backup do aparelho para preservar os registros.