# FechaConta

Aplicativo mobile para organização do trabalho de profissionais autônomos. O app foi pensado para funcionar offline e manter os dados no próprio aparelho.

## Funcionalidades

- **Painel inicial:** resultado do mês, receitas, despesas, clientes, orçamentos em aberto e valores pendentes.
- **Clientes:** cadastro, edição, pesquisa, telefone, e-mail e observações.
- **Orçamentos:** cadastro e edição de propostas, valor, prazo, observações e etapas (em aberto, aprovado, concluído e recusado).
- **Financeiro:** receitas e despesas, categorias, vencimento, status pago/recebido ou pendente, edição e filtros.
- **Relatórios:** resultado mensal, despesas por categoria e histórico dos últimos meses.
- **Perfil do negócio:** nome comercial, responsável e contatos.
- **Backup:** exportação e restauração de clientes, orçamentos, movimentações e perfil em arquivo JSON.
- **Aparência:** tema claro, escuro ou conforme o sistema.
- **Banco local:** SQLite com migração de esquema para preservar dados existentes ao atualizar.

## Tecnologias

- React Native + Expo SDK 52
- TypeScript
- Expo Router
- SQLite (expo-sqlite)
- FastAPI (backend inicial em desenvolvimento)

## Executar o app

```bash
cd mobile
npm install
npx expo install --fix
npm run typecheck
npx expo start
```

## Gerar APK

O workflow **Build Android APK** em GitHub Actions compila uma versão release e publica o arquivo `app-release.apk` como artefato do workflow.

## Dados, privacidade e limitações atuais

- O app é offline-first: os dados operacionais ficam no armazenamento local do aparelho.
- Não existe conta online, autenticação real, recuperação de senha ou sincronização em nuvem nesta versão. A tela inicial não exige cadastro porque o app funciona localmente.
- O backup é manual. Recomendamos exportar e guardar o arquivo JSON em outro local regularmente.
- O backend FastAPI é uma base inicial e ainda não está conectado ao app mobile.
- O APK precisa concluir o workflow e passar por teste de instalação/abertura em aparelho Android antes de ser considerado uma release validada.

## Repositório

https://github.com/Igor1223/fechaconta
