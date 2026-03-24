---
name: Creative MCP Bundle
description: MCP server bundle: Creative MCP Bundle
slug: creative-mcp-bundle
---

# Creative MCP Bundle

Pre-configured MCP servers for Figma, Cloudinary, AWS S3, Mux Video, and Brandfetch. A complete creative operations stack that lets your AI agent inspect designs, manage assets, process video, and pull brand guidelines.

## What's Included

| Server | Capabilities |
|--------|-------------|
| **Figma** | File inspection, component listing, style tokens, comment threads, asset export |
| **Cloudinary** | Image/video upload, transformation pipelines, folder management, delivery optimization |
| **AWS S3** | Brand asset storage, file upload/download, folder organization, presigned URLs |
| **Mux Video** | Video upload, transcoding, streaming, playback analytics, thumbnail generation |
| **Brandfetch** | Logo retrieval, brand colors, typography, brand guidelines for any company |

## Prerequisites

- Node.js 18+ and npx
- Figma account with personal access token
- Cloudinary account (free tier available)
- AWS account with S3 bucket and IAM credentials
- Mux account with access token
- Brandfetch API key (free tier available)

## Quick Setup

```bash
chmod +x setup.sh
./setup.sh
```

The script collects your API tokens interactively and writes a `.env` file.

## Manual Setup

1. Copy `mcp-config.json` to your config directory:
   ```bash
   cp mcp-config.json ~/.claude/mcp-servers.json
   ```

2. Set environment variables:
   ```bash
   export FIGMA_ACCESS_TOKEN="figd_your_token"
   export FIGMA_TEAM_ID="123456789"
   export CLOUDINARY_CLOUD_NAME="your_cloud"
   export CLOUDINARY_API_KEY="123456789012345"
   export CLOUDINARY_API_SECRET="your_secret"
   export AWS_ACCESS_KEY_ID="AKIAIOSFODNN7EXAMPLE"
   export AWS_SECRET_ACCESS_KEY="your_secret_key"
   export AWS_REGION="us-east-1"
   export S3_BUCKET_NAME="my-brand-assets"
   export MUX_TOKEN_ID="your_token_id"
   export MUX_TOKEN_SECRET="your_token_secret"
   export BRANDFETCH_API_KEY="your_brandfetch_key"
   ```

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `FIGMA_ACCESS_TOKEN` | Yes | Figma personal access token |
| `FIGMA_TEAM_ID` | No | Figma team ID for team-level file access |
| `CLOUDINARY_CLOUD_NAME` | Yes | Cloudinary cloud name from dashboard |
| `CLOUDINARY_API_KEY` | Yes | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Yes | Cloudinary API secret |
| `AWS_ACCESS_KEY_ID` | Yes | AWS IAM access key ID |
| `AWS_SECRET_ACCESS_KEY` | Yes | AWS IAM secret access key |
| `AWS_REGION` | No | AWS region for S3 bucket (defaults to us-east-1) |
| `S3_BUCKET_NAME` | Yes | S3 bucket name for asset storage |
| `MUX_TOKEN_ID` | Yes | Mux access token ID |
| `MUX_TOKEN_SECRET` | Yes | Mux access token secret |
| `BRANDFETCH_API_KEY` | Yes | Brandfetch API key |

## Troubleshooting

### Figma returns 403 on file access
- Personal access tokens can only access files you have permission to view
- For team files, ensure your Figma account is a member of the team
- Token scopes are automatic for personal tokens (all permissions your account has)

### Cloudinary upload fails
- Check that your API key and secret match the cloud name
- Free tier has a 25 credit/month limit — check usage at console.cloudinary.com
- Verify the upload preset allows unsigned uploads if applicable

### S3 access denied
- Ensure the IAM user has `s3:GetObject`, `s3:PutObject`, and `s3:ListBucket` permissions
- Check the bucket policy does not block the IAM user
- Verify the AWS region matches the bucket's actual region

### Mux video processing stuck
- Video processing can take 1-5 minutes depending on file size
- Check the asset status via the Mux dashboard for error details
- Ensure your token has both read and write permissions

### Brandfetch returns no data
- Some smaller brands may not have data in Brandfetch's database
- Use the full domain (e.g., `apple.com`) rather than just the company name
- Free tier is limited to 10 requests/minute

## Security Notes

- Use IAM roles instead of access keys in production environments
- Scope S3 permissions to the specific bucket and prefix needed
- Never commit `.env` or AWS credentials to version control
- Figma tokens grant full account access — treat them as passwords
- Rotate all API tokens every 90 days
- Consider using Cloudinary's unsigned upload presets for client-side uploads


## MCP Configuration

```json
{
  "mcpServers": {
    "figma": {
      "command": "npx",
      "args": ["-y", "@mcp/server-figma"],
      "env": {
        "FIGMA_ACCESS_TOKEN": "${FIGMA_ACCESS_TOKEN}",
        "FIGMA_TEAM_ID": "${FIGMA_TEAM_ID:-}"
      },
      "description": "Read files, components, styles, comments, and export assets from Figma design files"
    },
    "cloudinary": {
      "command": "npx",
      "args": ["-y", "@mcp/server-cloudinary"],
      "env": {
        "CLOUDINARY_CLOUD_NAME": "${CLOUDINARY_CLOUD_NAME}",
        "CLOUDINARY_API_KEY": "${CLOUDINARY_API_KEY}",
        "CLOUDINARY_API_SECRET": "${CLOUDINARY_API_SECRET}"
      },
      "description": "Upload, transform, organize, and deliver images and videos via Cloudinary asset management"
    },
    "aws-s3-assets": {
      "command": "npx",
      "args": ["-y", "@mcp/server-s3"],
      "env": {
        "AWS_ACCESS_KEY_ID": "${AWS_ACCESS_KEY_ID}",
        "AWS_SECRET_ACCESS_KEY": "${AWS_SECRET_ACCESS_KEY}",
        "AWS_REGION": "${AWS_REGION:-us-east-1}",
        "S3_BUCKET_NAME": "${S3_BUCKET_NAME}"
      },
      "description": "Store, retrieve, and organize brand assets, design exports, and media files in AWS S3"
    },
    "mux-video": {
      "command": "npx",
      "args": ["-y", "@mcp/server-mux"],
      "env": {
        "MUX_TOKEN_ID": "${MUX_TOKEN_ID}",
        "MUX_TOKEN_SECRET": "${MUX_TOKEN_SECRET}"
      },
      "description": "Upload, transcode, stream, and analyze video content via Mux video infrastructure"
    },
    "brandfetch": {
      "command": "npx",
      "args": ["-y", "@mcp/server-brandfetch"],
      "env": {
        "BRANDFETCH_API_KEY": "${BRANDFETCH_API_KEY}"
      },
      "description": "Retrieve brand logos, colors, fonts, and brand guidelines from any company via Brandfetch"
    }
  }
}

```
