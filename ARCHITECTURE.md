# CloudWise architecture

```mermaid
flowchart TD
  U[Student / Evaluator browser] --> V[Next.js frontend on Vercel]
  V --> API[Next.js serverless API routes]
  API --> E[Cost and elasticity engine]
  API --> DB[(Supabase Postgres)]
  E --> R[JSON recommendation and cost breakdown]
  R --> V
```

Frontend and API are hosted on Vercel. Scenario data is persisted in Supabase Postgres. The cost engine is deterministic application code and uses the fictional ABES rate card in `lib/config.ts`.
