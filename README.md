# JOBai

App mobile de busca de empregos com inteligência artificial e análise ATS do currículo.

Feito com [Expo](https://expo.dev) (SDK 58), React Native e Expo Router.

## Rodando o projeto

```bash
npm install
npx expo start
```

Abra o app **Expo Go** no celular e escaneie o QR code. Se o celular não encontrar o computador na rede, use `npx expo start --tunnel`.

## Estrutura

- `src/app/`: telas (rotas do Expo Router)
  - `index.tsx`: boas-vindas
  - `(tabs)/`: abas Início, Vagas, Meu CV e Perfil
  - `job/[id].tsx`: detalhes da vaga
- `src/components/`: componentes reutilizáveis (`ui/` tem os componentes básicos)
- `src/context/`: estado compartilhado (currículo e análise ATS)
- `src/services/`: "API" do app. Hoje é simulada (`services/mock/`): troque o corpo das funções por chamadas reais e as telas continuam iguais
- `src/hooks/use-jobs.ts`: hooks de dados com TanStack Query (cache, carregamento e erro)
- `src/constants/theme.ts`: cores e espaçamentos

## Comandos

```bash
npx expo lint       # lint
npx tsc --noEmit    # checagem de tipos
npx expo-doctor     # diagnóstico do projeto
```
