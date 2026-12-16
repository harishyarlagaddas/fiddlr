#!/usr/bin/env bash
# One-time infrastructure setup. Needs AWS CLI configured with admin-ish rights.
set -euo pipefail
DOMAIN="${DOMAIN:-fiddlr.org}"
STACK="${STACK:-fiddlr-site}"

ZONE_ID=$(aws route53 list-hosted-zones-by-name --dns-name "$DOMAIN" \
  --query "HostedZones[?Name=='${DOMAIN}.'].Id | [0]" --output text | sed 's#/hostedzone/##')
[ "$ZONE_ID" != "None" ] || { echo "No hosted zone found for $DOMAIN"; exit 1; }

echo "Deploying $STACK (zone $ZONE_ID) in us-east-1. Certificate validation + CloudFront can take 10-20 min..."
aws cloudformation deploy \
  --region us-east-1 \
  --stack-name "$STACK" \
  --template-file "$(dirname "$0")/template.yaml" \
  --parameter-overrides DomainName="$DOMAIN" HostedZoneId="$ZONE_ID"

aws cloudformation describe-stacks --region us-east-1 --stack-name "$STACK" \
  --query "Stacks[0].Outputs" --output table
