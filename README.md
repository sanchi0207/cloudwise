# CloudWise

**Student:** Sanchi Sangal  
**University Roll Number:** 2500320100990  
**Problem Chosen:** Problem 2 — CloudWise  
**Project Type:** Individual

CloudWise is a cloud infrastructure decision simulator that recommends suitable cloud service and deployment models, compares five infrastructure pricing options, and simulates workload elasticity over a 24-hour traffic pattern.

## 1. Features

- Workload input with expected users, storage, data transfer and infrastructure requirements.
- Three traffic templates and editable 24-hour request patterns.
- Cloud service model recommendation: IaaS, PaaS or SaaS.
- Deployment model recommendation: Public, Private or Hybrid.
- Monthly cost comparison across five options:
  - On-demand IaaS
  - Reserved IaaS
  - PaaS
  - SaaS
  - On-premise
- Elasticity simulation with instance requirements, over-provisioning waste, estimated compute savings and scale-up delay.
- Save and retrieve scenarios using Supabase.
- Shareable scenario URLs.
- Side-by-side comparison of saved scenarios.
- REST API for workload estimation.

## 2. Technology Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js, React, TypeScript |
| Backend | Next.js Route Handlers |
| Database | Supabase PostgreSQL |
| Charts | Recharts |
| Styling | CSS |
| Deployment target | Vercel |

## 3. System Parameters

All pricing and simulation parameters are maintained in `lib/config.ts`.

- Target utilization: 70%
- Minimum instances: 1
- Scale-up delay: 1 hour
- Month duration: 30 days / 720 hours
- IaaS instance capacities: Small 100, Medium 200, Large 400 requests/second
- PaaS capacity: 150 requests/second per instance
- Reserved IaaS discount: 40%

All prices are simulated using the fictional ABES hackathon rate card. They are not live cloud-provider prices.

## 4. Architecture

- **Frontend:** Collects workload details and displays recommendations, pricing and simulation results.
- **Backend:** Processes estimation requests and applies recommendation and cost-calculation logic.
- **Database:** Stores saved scenarios and their results in Supabase PostgreSQL.
- **API:** Exposes endpoints for estimation, health checks and scenario management.

See `ARCHITECTURE.md` and `architecture-diagram.pdf` for the architecture documentation.

## 5. Recommendation Logic

The recommendation engine uses workload requirements:

- IaaS is recommended when OS-level control is required.
- SaaS is recommended for workloads with at least 500 users when OS-level control is not required.
- PaaS is recommended for other workloads without OS-level control requirements.
- Public deployment is recommended when data does not need to remain on campus.
- Private deployment is recommended for campus-only data with up to 300 users.
- Hybrid deployment is recommended for campus-only data with more than 300 users.

Detailed rules and assumptions are available on the application's **How we decide** page.

## 6. API Documentation

### `GET /health`

Returns the application health status.

### `GET /api/health`

Returns the API health status.

### `POST /api/estimate`

Accepts workload information and returns a recommendation, pricing breakdown and elasticity simulation.

Example request:

```json
{
  "name": "College ERP",
  "users": 800,
  "template": "college ERP",
  "storageGb": 100,
  "dataOutGb": 250,
  "needsOsControl": false,
  "dataMustStayOnCampus": false
}
```

A custom `traffic` array containing 24 hourly requests-per-second values can also be supplied.

### `GET /api/scenarios`

Returns saved scenarios.

### `POST /api/scenarios`

Saves a workload scenario.

### `GET /api/scenarios/{id}`

Retrieves a saved scenario by its ID.

## 7. Local Setup

### Requirements

- Node.js 20.9 or later
- npm
- A Supabase project

### Installation

Clone the repository:

```bash
git clone https://github.com/sanchi0207/cloudwise.git
cd cloudwise
```

Install dependencies:

```bash
npm install
```

Create a local environment file:

```bash
copy .env.example .env.local
```

Add the following variables to `.env.local` using your own Supabase project credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_publishable_key
```

Run the SQL in `supabase-schema.sql` in the Supabase SQL Editor.

Start the development server:

```bash
npm run dev
```

Open the local URL printed in the terminal.

**Security:** Never commit `.env.local` or expose database credentials.

## 8. Scaling Considerations

The application calculates estimates per request and stores scenarios in Supabase rather than relying on server memory.

Potential bottlenecks under high traffic include serverless function concurrency, request quotas and database capacity. Connection pooling, indexing, caching and load testing can help improve scalability.

The simulator uses simplified assumptions and does not represent actual cloud-provider SLAs.

## 9. Project Links

- **GitHub Repository:** https://github.com/sanchi0207/cloudwise
- Live Demo: https://cloudwise-imnkxqye9-cloudwise3.vercel.app/
- Health Endpoint: https://cloudwise-imnkxqye9-cloudwise3.vercel.app/health
- **Demo Video:** To be added.

## 10. Declaration

This is an individual student project developed for the ABES Cloud Hackathon, Problem 2.

AI tools were used for planning, implementation assistance, debugging and documentation. The student is responsible for reviewing, testing and understanding the submitted implementation.