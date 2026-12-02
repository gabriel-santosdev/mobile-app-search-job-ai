# Graph Report - mobile-app-search-job-ai  (2026-12-02)

## Corpus Check
- 57 files · ~10,536 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 2 file(s) not represented in the graph (top: (none) 2)

## Summary
- 327 nodes · 868 edges · 23 communities (15 shown, 8 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `282a86c0`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- resume.tsx
- expo
- animated-icon.tsx
- resume-context.tsx
- tsconfig.json
- scripts
- JOBai
- AGENTS.md
- home.tsx
- job.ts
- package.json
- skeleton.tsx
- score-ring.tsx
- expo-system-ui@~58.0.7
- dependencies
- expo-constants@~58.0.16
- expo-font@~58.0.12
- expo-haptics
- expo-image
- expo-linking@~58.0.17
- react-native-safe-area-context

## God Nodes (most connected - your core abstractions)
1. `useTheme()` - 35 edges
2. `ThemedText()` - 33 edges
3. `react-native` - 31 edges
4. `ThemedView()` - 21 edges
5. `Icon()` - 20 edges
6. `HomeScreen()` - 18 edges
7. `Card()` - 18 edges
8. `Spacing` - 17 edges
9. `ResumeScreen()` - 16 edges
10. `JobDetailsScreen()` - 15 edges

## Surprising Connections (you probably didn't know these)
- `JobsScreen()` --calls--> `AiSearchBar()`  [EXTRACTED]
  src/app/(tabs)/jobs.tsx → src/components/ai-search-bar.tsx
- `JobsScreen()` --calls--> `JobListSkeleton()`  [EXTRACTED]
  src/app/(tabs)/jobs.tsx → src/components/ui/skeleton.tsx
- `JobsScreen()` --calls--> `useJobSearch()`  [EXTRACTED]
  src/app/(tabs)/jobs.tsx → src/hooks/use-jobs.ts
- `JobCard()` --calls--> `PressableScale()`  [EXTRACTED]
  src/components/job-card.tsx → src/components/ui/pressable-scale.tsx
- `JobCard()` --calls--> `formatSalary()`  [EXTRACTED]
  src/components/job-card.tsx → src/utils/format.ts

## Import Cycles
- None detected.

## Communities (23 total, 8 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.13
Nodes (14): expo@~58.1.1, expo-document-picker@~58.0.5, @expo/ui@~58.1.0, expo-web-browser@~58.1.0, react-native-gesture-handler@~3.3.0, main, name, private (+6 more)

### Community 1 - "resume.tsx"
Cohesion: 0.07
Nodes (36): react-native, styles, TabsLayout(), AiSearchBar(), AiSearchBarProps, styles, AppTabs(), AppTabs() (+28 more)

### Community 2 - "expo"
Cohesion: 0.06
Nodes (31): backgroundColor, backgroundImage, foregroundImage, monochromeImage, adaptiveIcon, predictiveBackGestureEnabled, web, projectId (+23 more)

### Community 3 - "animated-icon.tsx"
Cohesion: 0.19
Nodes (12): expo-router@~58.0.34, react-native-worklets@0.13.0, @tanstack/react-query@^5.108.4, expo-router, expo-splash-screen, react-native-worklets, @tanstack/react-query, RootLayout() (+4 more)

### Community 4 - "resume-context.tsx"
Cohesion: 0.18
Nodes (13): ResumeContext, ResumeContextValue, ResumeStatus, hashString(), simulateLatency(), analyzeResume(), buildChecks(), buildSuggestions() (+5 more)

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
Cohesion: 0.14
Nodes (37): FEATURES, styles, WelcomeScreen(), JobDetailsScreen(), styles, HomeScreen(), JobsScreen(), PREFERENCES (+29 more)

### Community 11 - "job.ts"
Cohesion: 0.09
Nodes (35): react-native-reanimated, describeFilters(), styles, WORK_MODES, LEVEL_LABEL, SEARCH_SUGGESTIONS, WORK_MODE_LABEL, jobKeys (+27 more)

### Community 12 - "package.json"
Cohesion: 0.18
Nodes (11): { defineConfig }, expoConfig, devDependencies, eslint@^9.0.0, eslint-config-expo@~58.0.4, @types/react@~19.3.0, typescript@~6.0.3, eslint (+3 more)

### Community 13 - "skeleton.tsx"
Cohesion: 0.24
Nodes (7): react@19.3.0, react, JobCardSkeleton(), JobListSkeleton(), Skeleton(), SkeletonProps, styles

### Community 14 - "score-ring.tsx"
Cohesion: 0.39
Nodes (6): ScoreRing(), ScoreRingProps, styles, easeOutCubic(), useCountUp(), getScoreTone()

### Community 16 - "dependencies"
Cohesion: 0.11
Nodes (18): dependencies, expo-device@~58.0.5, expo-glass-effect@~58.0.6, expo-splash-screen@~58.0.15, expo-status-bar@~58.0.5, expo-symbols@~58.0.5, react-dom@19.3.0, react-native@0.88.1 (+10 more)

## Knowledge Gaps
- **1 isolated node(s):** `expo/tsconfig.base`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 112 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react-native` connect `resume.tsx` to `package.json`, `animated-icon.tsx`, `home.tsx`, `job.ts`, `skeleton.tsx`, `score-ring.tsx`, `dependencies`?**
  _High betweenness centrality (0.145) - this node is a cross-community bridge._
- **What connects `expo/tsconfig.base` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Why does `dependencies` connect `dependencies` to `package.json`, `animated-icon.tsx`, `skeleton.tsx`, `expo-system-ui@~58.0.7`, `expo-constants@~58.0.16`, `expo-font@~58.0.12`, `expo-haptics`, `expo-image`, `expo-linking@~58.0.17`, `react-native-safe-area-context`?**
  _High betweenness centrality (0.063) - this node is a cross-community bridge._
- **Should `resume.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07322068612391193 - nodes in this community are weakly interconnected._
- **Why does `react` connect `skeleton.tsx` to `package.json`, `resume.tsx`, `animated-icon.tsx`, `resume-context.tsx`, `job.ts`, `score-ring.tsx`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._
- **Should `expo` be split into smaller, more focused modules?**
  _Cohesion score 0.0625 - nodes in this community are weakly interconnected._