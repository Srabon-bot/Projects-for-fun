# BotSight BD: 8-Week Development Roadmap

This document outlines the engineering process followed to build and refine the BotSight BD platform.

## Phase 1: Foundation & UI/UX (Weeks 1-2)
- **Objective**: Establish a type-safe React environment and define the visual language.
- **Key Actions**:
  - Implemented **TypeScript** interfaces (`types.ts`) to ensure data consistency across the analyzer and the UI.
  - Developed a responsive dashboard using **Tailwind CSS**, focusing on a "clean-tech" aesthetic.
  - Built reusable components like `ScoreGauge` using SVG math for precise data representation.

## Phase 2: Intelligence Engine Architecture (Weeks 3-4)
- **Objective**: Connect to the LLM backend and define the AEO logic.
- **Key Actions**:
  - Integrated the **Google GenAI SDK**.
  - Engineered the **System Instruction Layer** to act as a regional auditor rather than a general chatbot.
  - Implemented strict **JSON Schema enforcement** to ensure the AI output could be parsed into charts without errors.

## Phase 3: Regional Data Tuning (Weeks 5-6)
- **Objective**: Pivot the engine strictly toward the Bangladesh Market.
- **Key Actions**:
  - Refined the "AEO Logic" to weigh local citations (Dhaka/Chittagong context) more heavily.
  - Added benchmarking against local giants (e.g., bKash, Daraz) to provide realistic competitive analysis.
  - Developed the `MetricCard` system to show "Trends" based on AI sentiment.

## Phase 4: Refinement & Optimization (Weeks 7-8)
- **Objective**: Final polish, performance tuning, and documentation.
- **Key Actions**:
  - Optimized Recharts rendering for smooth dashboard transitions.
  - Added "External Link Discovery" to bridge the gap between analysis and brand action.
  - Conducted performance audits to ensure high Lighthouse scores for the dashboard.
  - Finalized technical documentation for production handover.
