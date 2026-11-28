# Exam Guider Android APK

The Android WebView project is in this repository. The GitHub Actions workflow builds an installable debug APK.

## Build
1. Open the repository's **Actions** tab.
2. Select **Build Exam Guider APK**.
3. Choose **Run workflow**.
4. When the run completes, open it and download the **exam-guider-debug-apk** artifact ZIP.
5. Extract the ZIP to get `app-debug.apk`, then install it on Android.

## Connect the AI guide
The app uses a Cloudflare Worker to keep the Anthropic API key out of the app. Deploy `worker.js`, add `ANTHROPIC_API_KEY` as a Worker secret, then add a repository variable named `WORKER_URL` containing the deployed Worker URL (for example, `https://your-worker.your-account.workers.dev`). Run the workflow again to bake that endpoint into the APK.

Never put the Anthropic API key in this repository or inside the APK.
