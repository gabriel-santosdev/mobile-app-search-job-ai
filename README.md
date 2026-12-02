# JOBai

![Telas do JOBai: boas-vindas, início, busca de vagas, detalhes da vaga e análise ATS do currículo](docs/screenshots/jobai-readme.png)

App mobile de busca de vagas com IA. Você descreve a vaga em linguagem natural, o app entende os filtros, mostra as vagas por compatibilidade com o seu perfil e avalia seu currículo como um sistema ATS faria.

> **Projeto de estudo, mock-first.** Ainda não há backend: a "IA" e a "API" são simuladas localmente em [`src/services/mock/`](src/services/mock/), com latência artificial para as telas exibirem os estados de carregamento. A camada de serviços já tem a forma de uma API real. Veja [Trocando o mock por uma API real](#trocando-o-mock-por-uma-api-real).

## Funcionalidades

- **Busca em linguagem natural.** Ao digitar algo como _"vagas remotas de React Native júnior em SP acima de 10k"_, o app extrai a modalidade, o nível, a cidade, o salário mínimo e as palavras-chave, e mostra o que entendeu em "A IA entendeu".
- **Vagas por compatibilidade.** Cada vaga tem um percentual de match e mostra quais palavras-chave já estão no seu CV e quais faltam.
- **Análise ATS do currículo.** Você envia um PDF ou Word e recebe uma nota de 0 a 100, uma lista de verificações (formato, seções, palavras-chave, resultados mensuráveis) e sugestões de melhoria.
- **Filtros rápidos** por modalidade de trabalho (remoto, híbrido, presencial).
- **Tema claro e escuro** automático, que segue o sistema.

### Experiência de uso

- Feedback tátil (`expo-haptics`) e efeito de mola ao pressionar botões, chips e cards
- Os itens das listas entram em cascata e se reorganizam com animação quando o filtro muda
- Skeletons no lugar de spinners, com as mesmas medidas do conteúdo real
- Os detalhes da vaga são pré-carregados quando o dedo encosta no card, então a tela abre sem loading
- Puxar para atualizar no Início e em Vagas
- A nota ATS aparece com contagem animada
- As animações respeitam a opção "Reduzir movimento" do sistema

## Stack

| Área | Tecnologia |
| --- | --- |
| Framework | [Expo](https://expo.dev) SDK 58, React Native 0.88, React 19 |
| Navegação | [Expo Router](https://docs.expo.dev/router/introduction/), com rotas tipadas e abas nativas |
| Dados | [TanStack Query](https://tanstack.com/query) para cache, loading, erro e prefetch |
| Animações | React Native Reanimated 4 e Gesture Handler |
| Nativo | `expo-haptics`, `expo-document-picker`, `expo-image`, `expo-symbols` |
| Linguagem | TypeScript, com React Compiler ativo |

## Começando

**Pré-requisitos:** Node.js LTS e o app [Expo Go](https://expo.dev/go) no celular (ou um emulador Android ou simulador iOS).

```bash
npm install
npx expo start
```

Para abrir o app:

- **No celular:** escaneie o QR code com o Expo Go. Se o celular não achar o computador na rede, use `npx expo start --tunnel`.
- **No emulador ou simulador:** pressione `a` (Android) ou `i` (iOS) no terminal.
- **No navegador:** pressione `w`. Haptics não funcionam na web.

> Para adicionar dependências, use sempre `npx expo install <pacote>` em vez de `npm install`, porque ele escolhe a versão compatível com o SDK.

## Estrutura

```
src/
├── app/                    # Telas (cada arquivo é uma rota do Expo Router)
│   ├── _layout.tsx         # Providers (tema, React Query, currículo) e Stack raiz
│   ├── index.tsx           # Boas-vindas
│   ├── (tabs)/             # Abas: Início, Vagas, Meu CV e Perfil
│   └── job/[id].tsx        # Detalhes da vaga
├── components/             # Componentes de domínio (JobCard, ScoreRing, AiSearchBar…)
│   └── ui/                 # Componentes base (Button, Chip, Card, Screen, Skeleton, PressableScale…)
├── context/                # Estado compartilhado: currículo e análise ATS
├── hooks/                  # useJobs (TanStack Query), useTheme, useCountUp…
├── lib/                    # QueryClient, haptics e presets de animação
├── services/               # "API" do app
│   └── mock/               # Dados, parser de busca e latência simulados
├── constants/              # Tema (cores, espaçamentos) e rótulos
├── types/                  # Tipos de domínio (Job, AtsAnalysis…)
└── utils/                  # Formatação e cálculo de nota
```

## Arquitetura

```
Tela  →  hook (src/hooks/use-jobs.ts)  →  serviço (src/services/*)  →  mock / API
          TanStack Query: cache,           funções assíncronas
          loading, erro, prefetch          com tipos de domínio
```

- **As telas nunca chamam serviços direto.** Elas usam hooks como `useJobSearch`, `useRecommendedJobs` e `useJob`, que cuidam do cache (5 minutos de `staleTime`), dos estados de carregamento e erro e do `keepPreviousData` durante novas buscas.
- **As chaves de cache** ficam centralizadas em `jobKeys`, em [`use-jobs.ts`](src/hooks/use-jobs.ts).
- **O currículo e a análise ATS** ficam em um Context ([`resume-context.tsx`](src/context/resume-context.tsx)), porque são compartilhados entre Início e Meu CV.

### Trocando o mock por uma API real

As funções em [`jobs-service.ts`](src/services/jobs-service.ts) e [`resume-service.ts`](src/services/resume-service.ts) já têm assinaturas de uma API (`searchJobs`, `getRecommendedJobs`, `getJob`, `analyzeResume`). Para integrar um backend, troque o corpo delas por chamadas HTTP que devolvam os mesmos tipos de [`src/types/job.ts`](src/types/job.ts). Nenhuma tela precisa mudar.

O que cada mock simula:

| Mock | Comportamento | Equivalente real |
| --- | --- | --- |
| [`search-parser.ts`](src/services/mock/search-parser.ts) | Usa regex para transformar o texto livre em filtros | Chamada a um LLM no backend que devolve filtros estruturados |
| [`resume-service.ts`](src/services/resume-service.ts) | Gera uma nota determinística a partir do nome do arquivo | Upload do arquivo e análise com IA |
| [`latency.ts`](src/services/mock/latency.ts) | Espera de 600 a 900 ms | Latência de rede |

## Scripts

```bash
npx expo start      # servidor de desenvolvimento
npx expo lint       # lint (ESLint + regras do React Compiler)
npx tsc --noEmit    # checagem de tipos
npx expo-doctor     # diagnóstico de dependências e configuração
```

Rode `lint` e `tsc` antes de abrir um PR.

## Build

O app já está vinculado a um projeto [EAS](https://docs.expo.dev/eas/), que faz os builds na nuvem sem precisar de Xcode ou Android Studio. Ainda não há `eas.json`. Para criar os perfis de build:

```bash
npx eas-cli@latest build:configure               # gera o eas.json
npx eas-cli@latest build --profile development   # development build
npx eas-cli@latest build --platform android      # build de produção
```

As pastas `ios/` e `android/` são geradas automaticamente (Continuous Native Generation) e não devem ser editadas à mão. Configurações nativas ficam em [`app.json`](app.json).

## Próximos passos

- [ ] Backend real para busca e análise de currículo
- [ ] Salvar vagas favoritas
- [ ] Candidatura pelo app
- [ ] Adaptar o CV para uma vaga específica com IA
- [ ] Revisão visual (design tokens, tipografia, efeitos de vidro)
