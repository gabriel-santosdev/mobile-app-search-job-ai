# Graph Report - mobile-app-search-job-ai  (2026-12-02)

## Corpus Check
- 43 files · ~7,401 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 2 file(s) not represented in the graph (top: (none) 2)

## Summary
- 258 nodes · 631 edges · 21 communities (13 shown, 8 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `550c84b0`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- dependencies
- resume.tsx
- expo
- animated-icon.tsx
- app-tabs.web.tsx
- tsconfig.json
- scripts
- JOBai
- AGENTS.md
- home.tsx
- jobs.tsx
- package.json
- react
- AiSearchBarProps
- app-tabs.tsx
- package.json
- expo-font@~58.0.12
- react-native-screens@~4.30.1
- expo-status-bar@~58.0.5
- react-dom@19.3.0

## God Nodes (most connected - your core abstractions)
1. `ThemedText()` - 31 edges
2. `react-native` - 27 edges
3. `useTheme()` - 27 edges
4. `ThemedView()` - 21 edges
5. `Icon()` - 18 edges
6. `expo` - 15 edges
7. `ResumeScreen()` - 15 edges
8. `Spacing` - 15 edges
9. `Card()` - 14 edges
10. `HomeScreen()` - 13 edges

## Surprising Connections (you probably didn't know these)
- `ResumeScreen()` --calls--> `getScoreTone()`  [EXTRACTED]
  src/app/(tabs)/resume.tsx → src/utils/score.ts
- `TabButton()` --calls--> `ThemedText()`  [EXTRACTED]
  src/components/app-tabs.web.tsx → src/components/themed-text.tsx
- `TabButton()` --calls--> `ThemedView()`  [EXTRACTED]
  src/components/app-tabs.web.tsx → src/components/themed-view.tsx
- `CustomTabList()` --calls--> `ThemedText()`  [EXTRACTED]
  src/components/app-tabs.web.tsx → src/components/themed-text.tsx
- `CustomTabList()` --calls--> `ThemedView()`  [EXTRACTED]
  src/components/app-tabs.web.tsx → src/components/themed-view.tsx

## Import Cycles
- None detected.

## Communities (21 total, 8 thin omitted)

### Community 0 - "dependencies"
Cohesion: 0.11
Nodes (19): dependencies, expo@~58.1.1, expo-constants@~58.0.16, expo-document-picker@~58.0.5, expo-glass-effect@~58.0.6, expo-linking@~58.0.17, expo-router@~58.0.34, expo-web-browser@~58.1.0 (+11 more)

### Community 1 - "resume.tsx"
Cohesion: 0.08
Nodes (36): react-native, FEATURES, styles, PREFERENCES, SETTINGS, styles, ACCEPTED_TYPES, CHECK_STATUS (+28 more)

### Community 2 - "expo"
Cohesion: 0.06
Nodes (31): backgroundColor, backgroundImage, foregroundImage, monochromeImage, adaptiveIcon, predictiveBackGestureEnabled, web, projectId (+23 more)

### Community 3 - "animated-icon.tsx"
Cohesion: 0.19
Nodes (12): expo-image@~58.0.19, expo-splash-screen@~58.0.15, react-native-reanimated@4.7.1, react-native-worklets@0.13.0, expo-image, expo-splash-screen, react-native-reanimated, react-native-worklets (+4 more)

### Community 4 - "app-tabs.web.tsx"
Cohesion: 0.60
Nodes (4): AppTabs(), CustomTabList(), styles, TabButton()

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
Cohesion: 0.25
Nodes (25): WelcomeScreen(), JobDetailsScreen(), styles, HomeScreen(), RECOMMENDED_JOBS, styles, JobsScreen(), ProfileScreen() (+17 more)

### Community 11 - "jobs.tsx"
Cohesion: 0.13
Nodes (18): expo-router, matchesQuery(), styles, WORK_MODES, styles, ResumeContext, ResumeContextValue, ResumeStatus (+10 more)

### Community 12 - "package.json"
Cohesion: 0.18
Nodes (11): { defineConfig }, expoConfig, devDependencies, eslint@^9.0.0, eslint-config-expo@~58.0.4, @types/react@~19.3.0, typescript@~6.0.3, eslint (+3 more)

### Community 16 - "package.json"
Cohesion: 0.13
Nodes (14): expo-device@~58.0.5, expo-symbols@~58.0.5, expo-system-ui@~58.0.7, @expo/ui@~58.1.0, react-native-safe-area-context@~5.11.1, main, name, private (+6 more)

## Knowledge Gaps
- **1 isolated node(s):** `expo/tsconfig.base`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 99 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react-native` connect `resume.tsx` to `dependencies`, `animated-icon.tsx`, `app-tabs.web.tsx`, `home.tsx`, `jobs.tsx`, `react`, `app-tabs.tsx`, `package.json`?**
  _High betweenness centrality (0.178) - this node is a cross-community bridge._
- **What connects `expo/tsconfig.base` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
- **Why does `dependencies` connect `dependencies` to `animated-icon.tsx`, `react`, `package.json`, `expo-font@~58.0.12`, `react-native-screens@~4.30.1`, `expo-status-bar@~58.0.5`, `react-dom@19.3.0`?**
  _High betweenness centrality (0.074) - this node is a cross-community bridge._
- **Should `resume.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08106473079249849 - nodes in this community are weakly interconnected._
- **Why does `expo-router` connect `jobs.tsx` to `dependencies`, `resume.tsx`, `animated-icon.tsx`, `app-tabs.web.tsx`, `home.tsx`, `app-tabs.tsx`, `package.json`?**
  _High betweenness centrality (0.054) - this node is a cross-community bridge._
- **Should `expo` be split into smaller, more focused modules?**
  _Cohesion score 0.0625 - nodes in this community are weakly interconnected._