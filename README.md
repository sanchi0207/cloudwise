# CloudWise

**Student:** [YOUR FULL NAME]  
**University roll number:** [YOUR ROLL NUMBER]  
**Problem chosen:** 2 — CloudWise  
**Summary:** A cloud service advisor comparing simulated costs and elastic scaling.

## 1. System parameters
All shared parameters are in `lib/config.ts`:
- Target utilisation: 70% per instance
- Minimum instances: 1 at every hour
- Scale-up delay: 1 hour
- Month: 30 days / 720 hours

## 2. Technical architecture
- **Frontend:** Next.js React UI, deployed on Vercel Hobby (PaaS).
- **Backend:** Next.js route handlers/serverless functions on Vercel (PaaS).
- **Database:** Supabase Postgres free tier (managed database service / PaaS).
- **Object storage:** Not required.
- **Service model of this application:** PaaS because it is deployed on a managed application platform.

## 3. Proof of zero cost
Intended services: Vercel Hobby and Supabase Free. No credit/debit card was entered and no paid plan was started. Confirm this statement is true before submission.

## 4. Scaling to 800 users
The app is stateless: estimates are calculated per request and saved scenarios are stored in Supabase rather than server memory. Vercel serverless functions can scale horizontally within free-plan limits. Under a sudden 800-user burst, likely bottlenecks are function concurrency/request quotas, database connection/query capacity, and free-plan usage limits. Use connection pooling, indexes, caching for read-heavy pages, and load testing. Free-tier limits still apply.

## 5. Setup and API
Requirements: Node.js 20.9+ and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Set the Supabase project URL and anon key in `.env.local`. Run `supabase-schema.sql` in the Supabase SQL editor. Never commit `.env.local`.

Endpoints:
- `GET /health` — mandatory health status JSON (also available at `GET /api/health`).
- `POST /api/estimate` — accepts workload JSON and returns recommendation, cost breakdown, and simulator output.
- `GET /api/scenarios` — lists saved scenarios.
- `POST /api/scenarios` — saves a scenario.
- `GET /api/scenarios/{id}` — retrieves a saved scenario.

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

A traffic array can be supplied instead of a template; it must contain 24 requests-per-second values.

## 6. Important links
- Live demo: [ADD DEPLOYED FRONTEND URL]
- Health endpoint: [ADD DEPLOYED /api/health URL]
- GitHub repository: [ADD PUBLIC REPOSITORY URL]
- Demo video: [ADD 2–3 MINUTE VIDEO URL]

## 7. Declaration
Individual project. AI tools used: ChatGPT for planning, implementation assistance, debugging and documentation. The student must review, test, understand and be able to explain every part of the submitted code.
