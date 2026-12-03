# FechaConta

Aplicativo Android/iOS para organização de profissionais autônomos.

## O que já funciona no aplicativo (0.2.0)
- Dashboard com resumo de clientes, orçamentos, receitas e despesas.
- Cadastro e exclusão de clientes (nome, telefone e e-mail).
- Cadastro e exclusão de orçamentos com valores em reais.
- Registro e exclusão de receitas e despesas.
- Tema claro, escuro ou conforme o sistema.
- Persistência local com SQLite: os dados continuam no aparelho após fechar o app.
- Interface em português e navegação por abas.

## Tecnologias
- Expo SDK 52, React Native e TypeScript.
- SQLite local via expo-sqlite.
- API inicial em FastAPI (endpoint de saúde).
- GitHub Actions para testes e compilação Android.

## Executar localmente
```bash
cd mobile
npm install
npx expo start
```

Para executar a API:
```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload
```

## Limitações conhecidas
Esta versão é offline-first e não possui login/autenticação real, sincronização em nuvem, exportação/backup dentro do app, vínculo de orçamento a cliente, edição de registros ou publicação nas lojas. Os dados ficam no armazenamento privado do aplicativo neste aparelho. Desinstalar o app pode apagar os dados. Faça backup do aparelho.

## Compilar APK
No GitHub, abra Actions e execute “Build Android APK” com Run workflow. Ao terminar com sucesso, baixe o artefato `fechaconta-android-apk`. O APK só deve ser considerado pronto quando o job terminar com sucesso.
