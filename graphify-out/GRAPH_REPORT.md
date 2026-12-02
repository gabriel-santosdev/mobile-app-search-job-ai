# Graph Report - mobile-app-search-job-ai  (2026-12-02)

## Corpus Check
- 29 files · ~4,268 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 2 file(s) not represented in the graph (top: (none) 2)

## Summary
- 188 nodes · 341 edges · 10 communities
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- package.json
- explore.tsx
- expo
- react-native
- reset-project.js
- animated-icon.web.tsx
- tsconfig.json
- scripts
- Welcome to your Expo app 👋
- AGENTS.md

## God Nodes (most connected - your core abstractions)
1. `react-native` - 17 edges
2. `ThemedText()` - 16 edges
3. `ThemedView()` - 15 edges
4. `expo` - 13 edges
5. `useTheme()` - 9 edges
6. `react` - 7 edges
7. `scripts` - 7 edges
8. `TabTwoScreen()` - 7 edges
9. `HomeScreen()` - 7 edges
10. `WebBadge()` - 7 edges

## Surprising Connections (you probably didn't know these)
- `TabLayout()` --calls--> `AnimatedSplashOverlay()`  [EXTRACTED]
  src/app/_layout.tsx → src/components/animated-icon.tsx
- `TabLayout()` --calls--> `AppTabs()`  [EXTRACTED]
  src/app/_layout.tsx → src/components/app-tabs.tsx
- `TabTwoScreen()` --calls--> `ExternalLink()`  [EXTRACTED]
  src/app/explore.tsx → src/components/external-link.tsx
- `TabTwoScreen()` --calls--> `ThemedText()`  [EXTRACTED]
  src/app/explore.tsx → src/components/themed-text.tsx
- `TabTwoScreen()` --calls--> `ThemedView()`  [EXTRACTED]
  src/app/explore.tsx → src/components/themed-view.tsx

## Import Cycles
- None detected.

## Communities (10 total, 0 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.06
Nodes (46): dependencies, expo@~58.1.1, expo-constants@~58.0.16, expo-device@~58.0.5, expo-font@~58.0.12, expo-glass-effect@~58.0.6, expo-linking@~58.0.17, expo-router@~58.0.34 (+38 more)

### Community 1 - "explore.tsx"
Cohesion: 0.13
Nodes (32): expo-symbols, styles, TabTwoScreen(), getDevMenuHint(), HomeScreen(), styles, AnimatedIcon(), AppTabs() (+24 more)

### Community 2 - "expo"
Cohesion: 0.08
Nodes (24): backgroundColor, backgroundImage, foregroundImage, monochromeImage, adaptiveIcon, predictiveBackGestureEnabled, reactCompiler, typedRoutes (+16 more)

### Community 3 - "react-native"
Cohesion: 0.18
Nodes (12): react@19.3.0, expo-router, expo-splash-screen, react, react-native, TabLayout(), AnimatedSplashOverlay(), glowKeyframe (+4 more)

### Community 4 - "reset-project.js"
Cohesion: 0.15
Nodes (8): exampleAssets, exampleDirPath, fs, oldDirs, path, readline, rl, root

### Community 5 - "animated-icon.web.tsx"
Cohesion: 0.17
Nodes (8): expo-image@~58.0.19, react-native-reanimated@4.7.1, expo-image, react-native-reanimated, glowKeyframe, keyframe, logoKeyframe, styles

### Community 6 - "tsconfig.json"
Cohesion: 0.25
Nodes (7): expo/tsconfig.base, compilerOptions, paths, strict, extends, include, @/assets/*

### Community 7 - "scripts"
Cohesion: 0.29
Nodes (7): scripts, android, ios, lint, reset-project, start, web

### Community 8 - "Welcome to your Expo app 👋"
Cohesion: 0.29
Nodes (6): Get a fresh project, Get started, Join the community, Learn more, Other setup steps, Welcome to your Expo app 👋

### Community 9 - "AGENTS.md"
Cohesion: 0.33
Nodes (5): Building with EAS, Commands, Expo has changed — do not trust your training data, Navigation & Routing, Rules

## Knowledge Gaps
- **1 isolated node(s):** `expo/tsconfig.base`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 81 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react-native` connect `react-native` to `package.json`, `explore.tsx`, `animated-icon.web.tsx`?**
  _High betweenness centrality (0.121) - this node is a cross-community bridge._
- **What connects `expo/tsconfig.base` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05920444033302498 - nodes in this community are weakly interconnected._
- **Why does `dependencies` connect `package.json` to `react-native`, `animated-icon.web.tsx`?**
  _High betweenness centrality (0.079) - this node is a cross-community bridge._
- **Should `explore.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13043478260869565 - nodes in this community are weakly interconnected._
- **Why does `scripts` connect `scripts` to `package.json`?**
  _High betweenness centrality (0.043) - this node is a cross-community bridge._
- **Should `expo` be split into smaller, more focused modules?**
  _Cohesion score 0.08 - nodes in this community are weakly interconnected._