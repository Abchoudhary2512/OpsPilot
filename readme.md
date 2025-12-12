# 🏗️ **Architecture Design — OpsPilot Lite**

## **High-Level Overview**

OpsPilot Lite is built from **three tightly integrated layers**:

### **1. Data Layer (GitHub + Metrics JSON)**

* GitHub API → Real issues & labels
* Metrics JSON → Error rate, latency, uptime
* Pulled by Kestra

### **2. AI Logic Layer (Kestra + Oumi)**

* **Kestra AI Agent** summarises both data sources
* **Kestra Workflow** applies decision rules
* **Oumi Evaluator** scores the accuracy of summaries

### **3. Presentation Layer (Vercel Dashboard)**

* Next.js UI displays:

  * AI summary
  * Decision outcome
  * Evaluation score
* Simple API route in Vercel triggers Kestra workflow
* Real-time UI refresh

Everything loops in a clean, cohesive flow.

---

# 🖼️ **Mermaid Architecture Diagram**

```mermaid
flowchart TD

    %% Users
    User([User<br/>Browser])

    %% Frontend & API
    subgraph Vercel[Frontend & API (Vercel)]
        Dashboard[Next.js Dashboard UI]
        APIRoute[Vercel API Route<br/>/api/run]
    end

    %% Kestra AI Workflow
    subgraph Kestra[Kestra Workflow Engine]
        FetchIssues[Task: Fetch GitHub Issues]
        FetchMetrics[Task: Fetch Metrics JSON]
        AISummary[AI Agent: Summarise Data]
        AIDecision[Decision Logic<br/>> Auto-action or OK]
        ProduceOutput[(Generate Summary JSON)]
    end

    %% External Sources
    GitHub[(GitHub Issues API)]
    Metrics[(Metrics JSON File<br/>Hosted in Repo or API)]

    %% Oumi Engine
    subgraph Oumi[Oumi Evaluation Engine]
        OumiEval[Evaluate Summary Quality]
    end

    %% User Interactions
    User --> Dashboard
    Dashboard --> APIRoute

    %% API triggers Kestra
    APIRoute --> Kestra

    %% Kestra Fetching
    Kestra --> FetchIssues
    Kestra --> FetchMetrics
    FetchIssues --> GitHub
    FetchMetrics --> Metrics
    GitHub --> FetchIssues
    Metrics --> FetchMetrics

    %% AI Processing
    FetchIssues --> AISummary
    FetchMetrics --> AISummary
    AISummary --> AIDecision
    AIDecision --> ProduceOutput

    %% Kestra back to Vercel
    ProduceOutput --> APIRoute
    APIRoute --> Dashboard

    %% Oumi Evaluation
    Dashboard --> OumiEval
    OumiEval --> Dashboard
```

---

# 📌 **Explanation of Architecture Components**

## **1. Vercel Frontend**

* Next.js dashboard
* Clean UI using shadcn/ui
* Displays:

  * AI summary
  * Decision outcome
  * Oumi evaluation score
* Calls an API route to trigger Kestra

## **2. Vercel API Route**

* Endpoint `/api/run`
* Sends POST request to Kestra’s trigger endpoint
* Receives processed summary JSON
* Sends data back to UI

## **3. Kestra Workflow**

Handles **all automation + AI intelligence**:

### Tasks:

1. **Fetch GitHub Issues**
   Using the GitHub API plugin

2. **Fetch Metrics JSON**
   Simple HTTP GET to your metrics file

3. **AI Summary Task**
   Kestra AI Agent summarises:

   * Issue count
   * Severity
   * Error rate
   * Uptime
   * Latency

4. **Decision Task**
   If errorRate > threshold →
   → Auto-create GitHub issue OR flag as unhealthy

5. **Return JSON Output**
   Back to Vercel

## **4. Oumi Evaluation**

* Runs a simple evaluation script
* Compares the AI summary against:

  * Ground truth summary
  * Or rule-based expected summary
* Produces an evaluation score

Displayed in UI as:

> “AI Summary Accuracy: 82%”

## **5. External Data Sources**

### GitHub Issues

A real operational data stream.

### Metrics JSON

Lightweight mock of monitoring data.

---
