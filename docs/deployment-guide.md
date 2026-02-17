# Deployment Guide

## Local
1. Copy `.env.example` to `.env` and fill secrets.
2. Run `docker compose up --build`.
3. Access frontend on `:3000`, backend on `:4000`.

## Production baseline
- Deploy frontend to Vercel or containerized Next.js behind CDN.
- Deploy backend on Kubernetes/ECS with autoscaling.
- Use MongoDB Atlas sharded cluster and Redis cluster mode.
- Configure S3 + CloudFront for media delivery.
- Use Stripe webhooks for payment state reconciliation.

## CI/CD
- GitHub Actions validates backend tests + frontend build.
- Container images tagged per commit SHA.
- Progressive rollout strategy: canary then full traffic.

## Observability
- Enable structured JSON logs with request IDs.
- Trace critical paths: auth, feed generation, ad delivery, checkout.
- Alerting on p95 latency, error rate, ad spend drift, queue lag.
