# CallRecords Dashboard

### **The Enterprise Command Center for Professional Recording Management**

![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)
![Version: 0.1.0](https://img.shields.io/badge/Version-0.1.0-emerald.svg)
![Frontend: Next.js 15](https://img.shields.io/badge/Frontend-Next.js%2015-black.svg)
![Styling: Tailwind v4](https://img.shields.io/badge/Styling-Tailwind%20v4-38bdf8.svg)

---

## **Overview**

**CallRecords** is a high-performance, SaaS-ready dashboard designed for modern contact centers. It provides a seamless, high-density interface for managing, filtering, and analyzing thousands of call recordings with pixel-perfect precision. Built on a cutting-edge technical stack, it bridges the gap between raw data and actionable insights.

---

## **🚀 Key Features**

### **1. Multi-Faceted Filtering Sidebar**
- **Smarter Search**: Advanced logic toggles (`Match All` / `Match Any`) for granular data isolation.
- **Dynamic Tagging**: High-performance tag inputs for `ANI` (Caller) and `DNIS` (Dialed) numbers with instant chip visualization.
- **Date Presets**: Efficient time-range selection (Today, Yesterday, Last 7 Days) to streamline workflow.

### **2. Premium Data Grid**
- **High-Density Design**: 48px row heights optimized for standard 1080p desktop monitors.
- **Live Status Indicators**: Pulse-animated emerald badges for `Inbound` calls and distinctive amber for `Outbound`.
- **Agent Avatars**: Color-coded, perfectly centered circular avatars for immediate agent recognition.
- **Row-Level Actions**: Instant playback, download simulation, and context menus per recording.

### **3. Command Center Player**
- **Waveform Visualizer**: Real-time canvas-based audio visualization using `wavesurfer.js`.
- **AI Transcript Engine**: A slide-up, glassmorphism-enhanced drawer that syncs speaker dialogue (Agent vs. Customer) with millisecond precision.
- **Transcript Search**: Keyword-based search within transcripts to pinpoint critical conversation moments instantly.

---

## **🛠️ The Tech Stack**

| Technology | Purpose |
| :--- | :--- |
| **Next.js 15 (App Router)** | High-performance framework / Turbopack build system. |
| **Tailwind CSS v4** | Next-gen "CSS-first" styling engine with custom theme tokens. |
| **Zustand** | Lightweight global state management for persistent audio playback. |
| **SWR** | Data-fetching layer with automated revalidation and loading states. |
| **Framer Motion** | Premium micro-animations and slide-up drawer effects. |
| **WaveSurfer.js** | Advanced HTML5 canvas audio visualization. |
| **shadcn/ui (Nova)** | Elite, production-hardened UI components. |

---

## **📁 Architecture**

```bash
src/
├── app/              # Next.js App Router (Layouts & Pages)
├── components/
│   ├── dashboard/   # Feature-specific (Table, Sidebar, Transcript)
│   ├── layout/      # Persistent Shell (Sidebar, TopNav, Player)
│   └── ui/          # shadcn primitives (Buttons, Inputs, etc.)
├── hooks/            # Custom logic (useRecordings, useRecordingData)
├── lib/              # Utilities & Mock Data (api-mock.ts)
└── store/            # Global State (Zustand Player Store)
```

---

## **🚦 Getting Started**

### **Prerequisites**
- **Node.js**: 20.x or higher
- **npm**: 10.x or higher

### **Installation**
1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-repo/call-records.git
   cd call-records
   ```
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Run development server**:
   ```bash
   npm run dev
   ```
4. **Build for production**:
   ```bash
   npm run build
   ```

---

## **🗺️ Roadmap**
- [ ] **AWS S3/Supabase Integration**: Connect mock storage to real cloud-based recording assets.
- [ ] **Real-time Analytics**: Integrate charting for call volume and sentiment trends.
- [ ] **RBAC (Role Based Access Control)**: Secure views for Managers vs. Agents.
- [ ] **Multi-format Export**: PDF/CSV generation for compliance reporting.

---

## **License**
This project is licensed under the **MIT License**. Created with ❤️ for high-performance engineering.
