#!/bin/bash

npm install
npm run build

# Set your bucket name and CloudFront distribution ID
BUCKET_NAME="harvast-temp-chatbot"
DISTRIBUTION_ID="EY4UDGJCJRVTZ"

# Sync files to S3
aws s3 sync dist/ s3://$BUCKET_NAME/

# Invalidate CloudFront cache
aws cloudfront create-invalidation --distribution-id $DISTRIBUTION_ID --paths "/*"
