---
title: Building an OSINT agent with n8n and LLMs
date: 2026-10-01
summary: How I automated the search for public requests for proposals.
image: ../../assets/images/osint-agent.svg
imageAlt: "Diagram of the agent: scrape documents, analyze and score them, deliver by email"
---

Finding requests for proposals (RFPs) is a chore nobody should have to do manually anymore. There are hundreds, even thousands of them every month, and sorting them to find the most relevant ones takes time. This is the kind of process a company should automate, and it's one of those I automated during my internship at [WAOUH MONDE](https://www.waouhmonde.com/).

## How it works

1. **Scrape:** n8n workflows pull new RFPs from public sources on a schedule.
2. **Analyze:** an LLM reads each one and scores its relevance for the company.
3. **Deliver:** high-value opportunities are summarized and sent to the team by email.

```python
score = llm.rate(rfp.text, profile=company_profile)
if score > 0.8:
    notify(team, rfp)
```

With that, I understood one thing:

> The best automation is the one that quietly saves time.
