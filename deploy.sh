#!/usr/bin/env bash
# Upload ./dist to S3 and invalidate CloudFront. Run `npm run build` first (or `npm run deploy`).
set -euo pipefail
STACK="${STACK:-fiddlr-site}"
cd "$(dirname "$0")"
[ -d dist ] || { echo "dist/ missing: run npm run build"; exit 1; }

out() { aws cloudformation describe-stacks --region us-east-1 --stack-name "$STACK" \
  --query "Stacks[0].Outputs[?OutputKey=='$1'].OutputValue" --output text; }
BUCKET=$(out BucketName); DIST=$(out DistributionId)

# Hashed assets: cache for a year. Everything else (index.html, 404, favicon): always revalidate.
aws s3 sync dist "s3://$BUCKET" --delete --exclude "assets/*" \
  --cache-control "no-cache"
aws s3 sync dist/assets "s3://$BUCKET/assets" --delete \
  --cache-control "public,max-age=31536000,immutable"

aws cloudfront create-invalidation --distribution-id "$DIST" --paths "/*" >/dev/null
echo "Deployed → https://fiddlr.org"
