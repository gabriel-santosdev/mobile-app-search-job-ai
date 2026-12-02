# Graph Report - mobile-app-search-job-ai  (2026-12-02)

## Corpus Check
- 52 files · ~9,539 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 2 file(s) not represented in the graph (top: (none) 2)

## Summary
- 301 nodes · 775 edges · 19 communities (13 shown, 6 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `71b0a82c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- resume.tsx
- expo
- animated-icon.tsx
- app-tabs.web.tsx
- tsconfig.json
- scripts
- JOBai
- AGENTS.md
- home.tsx
- job.ts
- package.json
- react
- AiSearchBarProps
- expo-system-ui@~58.0.7
- dependencies
- expo-web-browser@~58.1.0
- react-native-web@~0.21.4

## God Nodes (most connected - your core abstractions)
1. `ThemedText()` - 33 edges
2. `useTheme()` - 31 edges
3. `react-native` - 28 edges
4. `ThemedView()` - 21 edges
5. `Icon()` - 20 edges
6. `ResumeScreen()` - 16 edges
7. `Card()` - 16 edges
8. `Spacing` - 16 edges
9. `expo` - 15 edges
10. `HomeScreen()` - 15 edges

## Surprising Connections (you probably didn't know these)
- `HomeScreen()` --calls--> `useRecommendedJobs()`  [EXTRACTED]
  src/app/(tabs)/home.tsx → src/hooks/use-jobs.ts
- `JobsScreen()` --calls--> `useJobSearch()`  [EXTRACTED]
  src/app/(tabs)/jobs.tsx → src/hooks/use-jobs.ts
- `ResumeScreen()` --calls--> `formatFileSize()`  [EXTRACTED]
  src/app/(tabs)/resume.tsx → src/utils/format.ts
- `ResumeScreen()` --calls--> `getScoreTone()`  [EXTRACTED]
  src/app/(tabs)/resume.tsx → src/utils/score.ts
- `JobDetailsScreen()` --calls--> `useJob()`  [EXTRACTED]
  src/app/job/[id].tsx → src/hooks/use-jobs.ts

## Import Cycles
- None detected.

## Communities (19 total, 6 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.12
Nodes (16): expo@~58.1.1, expo-constants@~58.0.16, expo-device@~58.0.5, expo-glass-effect@~58.0.6, react-dom@19.3.0, react-native-gesture-handler@~3.3.0, main, name (+8 more)

### Community 1 - "resume.tsx"
Cohesion: 0.08
Nodes (36): react-native, PREFERENCES, SETTINGS, styles, ACCEPTED_TYPES, CHECK_STATUS, styles, styles (+28 more)

### Community 2 - "expo"
Cohesion: 0.06
Nodes (31): backgroundColor, backgroundImage, foregroundImage, monochromeImage, adaptiveIcon, predictiveBackGestureEnabled, web, projectId (+23 more)

### Community 3 - "animated-icon.tsx"
Cohesion: 0.16
Nodes (14): expo-image@~58.0.19, react-native-reanimated@4.7.1, react-native-worklets@0.13.0, @tanstack/react-query@^5.108.4, expo-image, expo-splash-screen, react-native-reanimated, react-native-worklets (+6 more)

### Community 4 - "app-tabs.web.tsx"
Cohesion: 0.25
Nodes (8): expo-router@~58.0.34, expo-router, TabsLayout(), AppTabs(), AppTabs(), CustomTabList(), styles, TabButton()

### Community 6 - "tsconfig.json"
Cohesion: 0.25
Nodes (7): expo/tsconfig.base, compilerOptions, paths, strict, extends, include, @/assets/*

### Community 7 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, android, ios, lint, start, web

### Community 8 - "JOBai"
Cohesion: 0.40
Nodes (4): Comandos, Estrutura, JOBai, Rodando o projeto

### Community 9 - "AGENTS.md"
Cohesion: 0.29
Nodes (6): Building with EAS, Commands, Expo has changed — do not trust your training data, graphify, Navigation & Routing, Rules

### Community 10 - "home.tsx"
Cohesion: 0.19
Nodes (34): FEATURES, styles, WelcomeScreen(), JobDetailsScreen(), styles, HomeScreen(), styles, describeFilters() (+26 more)

### Community 11 - "job.ts"
Cohesion: 0.08
Nodes (38): ResumeContext, ResumeContextValue, ResumeStatus, jobKeys, useJob(), useJobSearch(), useRecommendedJobs(), getJob() (+30 more)

### Community 12 - "package.json"
Cohesion: 0.18
Nodes (11): { defineConfig }, expoConfig, devDependencies, eslint@^9.0.0, eslint-config-expo@~58.0.4, @types/react@~19.3.0, typescript@~6.0.3, eslint (+3 more)

### Community 16 - "dependencies"
Cohesion: 0.11
Nodes (19): dependencies, expo-document-picker@~58.0.5, expo-font@~58.0.12, expo-linking@~58.0.17, expo-splash-screen@~58.0.15, expo-status-bar@~58.0.5, expo-symbols@~58.0.5, @expo/ui@~58.1.0 (+11 more)

## Knowledge Gaps
- **1 isolated node(s):** `expo/tsconfig.base`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 107 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react-native` connect `resume.tsx` to `package.json`, `animated-icon.tsx`, `app-tabs.web.tsx`, `home.tsx`, `react`, `dependencies`?**
  _High betweenness centrality (0.156) - this node is a cross-community bridge._
- **What connects `expo/tsconfig.base` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.11764705882352941 - nodes in this community are weakly interconnected._
- **Why does `dependencies` connect `dependencies` to `package.json`, `animated-icon.tsx`, `app-tabs.web.tsx`, `react`, `expo-system-ui@~58.0.7`, `expo-web-browser@~58.1.0`, `react-native-web@~0.21.4`?**
  _High betweenness centrality (0.067) - this node is a cross-community bridge._
- **Should `resume.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07796610169491526 - nodes in this community are weakly interconnected._
- **Why does `expo-router` connect `app-tabs.web.tsx` to `package.json`, `resume.tsx`, `home.tsx`, `animated-icon.tsx`?**
  _High betweenness centrality (0.050) - this node is a cross-community bridge._
- **Should `expo` be split into smaller, more focused modules?**
  _Cohesion score 0.0625 - nodes in this community are weakly interconnected._