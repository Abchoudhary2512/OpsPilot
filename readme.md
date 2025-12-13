# 🌟 **Project Description — OpsPilot **

**OpsPilot ** is an AI-powered operational intelligence dashboard built with **Vercel**, **Kestra**, and **Oumi**.
In just a few seconds, it gathers real data from multiple systems, summarises it using an AI agent, makes autonomous decisions based on system health, and evaluates the quality of the AI's reasoning using Oumi.

The result: a fast, practical, production-ready tool that helps engineering teams instantly understand system status — and demonstrates powerful AI automation workflows end-to-end.

---

# 🚀 **What OpsPilot  Does**

### **1. Fetches Real Operational Data**

* Live GitHub Issues (open, closed, severity labels)
* System health metrics (error rate, latency, uptime) via a JSON endpoint

### **2. Uses Kestra’s AI Agent to Summarise**

Kestra orchestrates the following:

* Aggregates GitHub and metrics data
* Generates a natural-language operational summary
* Example:
  *“There are 3 open issues, including 1 critical bug. Error rate is 4.1%, above threshold. Latency is elevated.”*

### **3. Makes Decisions Automatically**

Based on thresholds:

* If **errorRate > 3%**, it flags the system as unhealthy
* If issues contain **critical bugs**, it raises a red alert
* The decision results are returned as structured JSON
* This satisfies the *“agent that makes decisions”* bonus requirement

### **4. Deploys a Smooth, Production-Ready Frontend on Vercel**

A Next.js dashboard:

* Trigger Kestra workflow on demand
* Display summaries, metrics, decisions in real time
* Fully optimized, SSR-fast, modern UI using shadcn/ui
* Zero cold starts thanks to Vercel Edge-ready APIs

### **5. Uses Oumi to Evaluate AI Reasoning**

The AI summary is passed into **Oumi**, which:

* Scores accuracy against ground truth
* Checks consistency
* Detects hallucinations
* Returns a numeric evaluation score (0–100)

This shows a meaningful and creative use of Oumi for model evaluation.

---

# 🧩 **Where This Fits in the Real World**

OpsPilot is a minimal but powerful demonstration of:

* AI-driven SRE workflows
* Auto-remediation
* Multi-system summarisation
* Automated incident detection
* Continuous model evaluation

In a real engineering team, this would save hours of manual checking and dramatically speed up operational awareness.

---
