@echo off
echo 🚀 Deploying ShemaGami to Vercel...

REM Check if .env.local exists
if not exist .env.local (
    echo ❌ Error: .env.local file not found
    echo Please create .env.local with your GOOGLE_AI_API_KEY
    exit /b 1
)

REM Install dependencies
echo 📦 Installing dependencies...
call npm install

REM Run build to check for errors
echo 🔨 Building application...
call npm run build

if %errorlevel% neq 0 (
    echo ❌ Build failed. Please fix errors before deploying.
    exit /b 1
)

REM Deploy to Vercel
echo 🌐 Deploying to Vercel...
call vercel --prod

echo ✅ Deployment complete!
echo Remember to set GOOGLE_AI_API_KEY in your Vercel environment variables.
