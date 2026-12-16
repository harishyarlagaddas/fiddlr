# fiddlr.org

Personal site (React + Vite) for projects and hobbies. Time-aware greeting, a quote of the day, and a card per project.

## Edit content
Everything lives in [`src/data.js`](src/data.js): `PROJECTS`, `HOBBIES`, `QUOTES`.
Add a project by copying an object in `PROJECTS` (status: `live` | `building` | `idea`; `link` optional).

## Develop
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs dist/
```

## Deploy to AWS (S3 + CloudFront + Route 53)
S3 website endpoints are HTTP-only, so the stack keeps the bucket **private** and serves it through **CloudFront** with an ACM HTTPS certificate, plus Route 53 alias records for `fiddlr.org` and `www.fiddlr.org`.

1. One-time infra (AWS CLI configured; uses your existing Route 53 hosted zone):
   ```bash
   ./infra/setup.sh
   ```
   Takes ~10-20 min (certificate DNS validation + CloudFront). Stack region must be `us-east-1`.
2. Every release:
   ```bash
   npm run deploy   # build, sync to S3, invalidate CloudFront
   ```

Override defaults with env vars: `DOMAIN=...`, `STACK=...`.
