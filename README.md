# Insta Enterprise Platform

Production-ready Instagram-like platform blueprint with ad monetization, horizontal scaling for 10M users, and CDN optimization.

## Full Folder Structure

```text
.
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── docs/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── seed/
│   │   ├── services/
│   │   ├── socket/
│   │   ├── tests/
│   │   ├── app.js
│   │   └── server.js
│   ├── Dockerfile
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   └── components/
│   ├── Dockerfile
│   └── package.json
├── docs/
│   ├── deployment-guide.md
│   └── system-design.md
├── infra/.github/workflows/ci.yml
├── .env.example
└── docker-compose.yml
```

## Step-by-step Deliverables
1. **System Architecture**: `docs/system-design.md`
2. **Schema Design**: `backend/src/models/*.js`
3. **Backend Implementation**: `backend/src/` MVC + Ads + Payments + Swagger + tests
4. **Frontend Implementation**: `frontend/src/` Instagram-like pages + ads UI + dashboards
5. **Real-time Features**: `backend/src/socket/index.js`
6. **Advertisement System Logic**: `backend/src/services/adService.js` + ad routes/middleware
7. **Deployment/Scaling Guide**: `docs/deployment-guide.md` + Docker + CI

## Core Capabilities Included
- Auth with JWT, OAuth-ready extension points, RBAC.
- Profiles, posts, stories, reels, messaging, notifications.
- Feed/explore foundations with scalable pagination.
- Full ad manager primitives: campaign setup, targeting, tracking, budget pacing, analytics.
- Stripe payment intent flow and transaction records.

## Run Locally
```bash
docker compose up --build
```
