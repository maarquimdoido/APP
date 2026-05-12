# Pulse Finance

Aplicativo mobile de gestao financeira em React Native com Expo, TypeScript, Supabase, biometria e uma base limpa para evolucao futura.

## Stack

- React Native + Expo
- Expo Router
- TypeScript
- Supabase
- NativeWind
- React Query
- Zustand
- React Native Reanimated
- react-native-gifted-charts
- Expo SecureStore
- Expo Local Authentication

## Estrutura

```text
app/
  (auth)/
  (app)/(tabs)/
src/
  components/
  constants/
  lib/
    storage/
    supabase/
  modules/
    auth/
    dashboard/
  providers/
  store/
  theme/
  utils/
```

## Como correr

1. Instala dependencias:

```bash
npm install
```

2. Cria o `.env` a partir do `.env.example`:

```bash
EXPO_PUBLIC_SUPABASE_URL=
EXPO_PUBLIC_SUPABASE_ANON_KEY=
# ou EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
```

3. Inicia o projeto:

```bash
npm run start
```

## Supabase sugerido

Tabelas iniciais:

- `profiles`
- `accounts`
- `categories`
- `transactions`
- `budgets`

Boas praticas:

- Ativar RLS em todas as tabelas
- Criar policies por `auth.uid()`
- Confirmacao de email ligada
- Rotacao de anon/service keys
- Auditoria e logs de auth ativos

## Setup Supabase

1. Cria um projeto no Supabase Dashboard.
2. Em `Connect` ou `Settings > API`, copia:
   - `Project URL`
   - `Publishable key` ou `anon key`
3. Preenche o `.env`.
4. No SQL Editor do Supabase, executa [supabase/schema.sql](C:/Users/Andre%20Guimaraes/Desktop/APP/supabase/schema.sql).
5. Em `Authentication > Providers`, deixa `Email` ativo.
6. Em `Authentication > URL Configuration`, configura:
   - `Site URL`: para web local, algo como `http://localhost:8082`
   - Redirect URLs adicionais conforme precisares depois
7. Para promover um utilizador a admin, executa [supabase/admin-user.sql](C:/Users/Andre%20Guimaraes/Desktop/APP/supabase/admin-user.sql) depois de esse utilizador já existir no Auth.

Depois disso, cada novo utilizador criado no Auth ganha automaticamente:

- `profile`
- `Conta Principal`
- categorias base

## Seguranca

- Tokens persistidos em `expo-secure-store`
- Biometria local com `expo-local-authentication`
- Sessao isolada da UI
- Estrutura pronta para criptografia adicional de payloads sensiveis
- Ideal adicionar certificate pinning e device attestation numa fase de producao mais avancada

## Arquitetura

- `app/`: rotas e composicao de navegacao
- `modules/`: regras por dominio
- `lib/`: integracoes e infraestrutura
- `store/`: estado de sessao e preferencias
- `components/`: UI reutilizavel

## Producao e deploy

### iOS

- Configurar `bundleIdentifier`
- Validar Face ID permission string
- Usar EAS Build para gerar archive
- Rever App Privacy e armazenamento de dados

### Android

- Configurar `package`
- Assinatura com keystore no EAS
- Rever backup e encrypted storage
- Validar biometria em devices reais

### Pipeline recomendado

- `npm run typecheck`
- `npx expo install --check`
- `eas build --platform ios`
- `eas build --platform android`

## Proximos passos

- Integrar queries reais de `transactions`, `accounts` e `categories`
- Adicionar CRUD completo com formularios e validacao `zod`
- Criar onboarding de biometria separado do login
- Adicionar notificacoes e alertas de orcamento
- Preparar Open Finance / APIs bancarias por camada dedicada
