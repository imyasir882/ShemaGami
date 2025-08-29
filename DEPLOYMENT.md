# ShemaGami - Deployment Guide

## Environment Variables Setup

Before deploying, make sure to set up the following environment variables:

### For Local Development (.env.local)
```env
GOOGLE_AI_API_KEY=AIzaSyCachb35ov4N276UgjCBCmRK1lfvgt9OGE
NEXT_PUBLIC_APP_NAME=ShemaGami
```

### For Vercel Deployment
1. Go to your Vercel project dashboard
2. Navigate to Settings > Environment Variables
3. Add the following variables:
   - `GOOGLE_AI_API_KEY`: Your Google AI API key
   - `NEXT_PUBLIC_APP_NAME`: ShemaGami

## Deployment Steps

### Option 1: Deploy via Vercel CLI
1. Install Vercel CLI: `npm i -g vercel`
2. Login: `vercel login`
3. Deploy: `vercel --prod`

### Option 2: Deploy via GitHub Integration
1. Push code to GitHub repository
2. Import project in Vercel dashboard
3. Configure environment variables
4. Deploy automatically

## Post-Deployment Checklist

- [ ] Verify API key is set correctly
- [ ] Test image generation functionality
- [ ] Test image editing features
- [ ] Test style transfer
- [ ] Test multi-image composition
- [ ] Check responsive design on mobile
- [ ] Verify error handling works

## Troubleshooting

### Common Issues:
1. **API Key Issues**: Ensure the key is correctly set in Vercel environment variables
2. **Build Errors**: Check that all dependencies are installed
3. **Image Upload Issues**: Verify file size limits and MIME types
4. **CORS Issues**: Check Next.js API route configuration

## Security Notes

- Never commit the `.env.local` file to version control
- The `.gitignore` file is configured to exclude environment files
- API calls are made server-side to protect the API key
- Client-side code never exposes the actual API key
