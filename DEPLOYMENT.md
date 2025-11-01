# GitHub Pages Deployment Guide

This guide will walk you through deploying the AI Platform Hub website to GitHub Pages.

## Prerequisites

- A GitHub account
- Git installed on your local machine
- Basic knowledge of Git commands

## Method 1: Using GitHub Website (Easiest)

### Step 1: Create Repository

1. Go to [GitHub](https://github.com) and sign in
2. Click the **+** icon in the top right and select **"New repository"**
3. Name your repository `ai-platform-hub`
4. Make sure it's set to **Public** (required for GitHub Pages)
5. **Don't** initialize with README
6. Click **"Create repository"**

### Step 2: Upload Files

1. On your new repository page, click **"uploading an existing file"**
2. Drag and drop all files from your project folder:
   - `index.html`
   - `platforms.html`
   - `comparison.html`
   - `main.js`
   - `resources/` folder (with all images)
   - `README.md`
   - `DEPLOYMENT.md`
3. Write a commit message like "Initial commit - AI Platform Hub"
4. Click **"Commit changes"**

### Step 3: Enable GitHub Pages

1. Go to your repository's **Settings** tab
2. Scroll down to **Pages** section in the left sidebar
3. Under **Source**, select **Deploy from a branch**
4. Select **main** branch and **/ (root)** folder
5. Click **Save**

### Step 4: Access Your Website

Your website will be available at:
```
https://[your-username].github.io/ai-platform-hub
```

It may take 5-10 minutes for the site to be live.

## Method 2: Using Git Command Line

### Step 1: Initialize Git Repository

```bash
cd /path/to/your/project
git init
git add .
git commit -m "Initial commit - AI Platform Hub"
```

### Step 2: Create GitHub Repository

1. Go to GitHub and create a new repository named `ai-platform-hub`
2. Don't initialize with README
3. Copy the repository URL (e.g., `https://github.com/yourusername/ai-platform-hub.git`)

### Step 3: Connect and Push

```bash
# Add remote repository
git remote add origin https://github.com/yourusername/ai-platform-hub.git

# Push to main branch
git branch -M main
git push -u origin main
```

### Step 4: Enable GitHub Pages

1. Go to your repository's Settings → Pages
2. Select source: Deploy from a branch → main branch → / (root)
3. Click Save

## Method 3: Using GitHub Desktop (GUI)

1. Download and install [GitHub Desktop](https://desktop.github.com/)
2. Add your project folder as a local repository
3. Create a new repository on GitHub through the app
4. Publish your repository
5. Go to GitHub website to enable Pages (follow Method 1, Step 3)

## Verification

After deployment:

1. Check the **Actions** tab in your repository to see if deployment was successful
2. Visit your GitHub Pages URL
3. Test all functionality:
   - Platform filtering and sorting
   - Interactive charts
   - Navigation between pages
   - Quick access launcher

## Custom Domain (Optional)

To use a custom domain:

1. Go to Settings → Pages → Custom domain
2. Enter your domain name
3. Configure DNS settings as instructed
4. Add a `CNAME` file to your repository with your domain name

## Troubleshooting

### Site not loading?
- Wait 5-10 minutes for GitHub Pages to deploy
- Check that repository is set to Public
- Verify all files are in the root directory

### Images not loading?
- Check that image paths are correct (relative paths)
- Ensure all images are uploaded to the `resources/` folder

### JavaScript not working?
- Open browser developer console (F12) to check for errors
- Ensure all external libraries are properly linked via CDN

## Next Steps

After successful deployment:

1. **Share your website** with the AI community
2. **Update content** as new platforms become available
3. **Add analytics** (Google Analytics, etc.) to track usage
4. **Contribute** to the open-source AI community

## Support

If you encounter issues:

1. Check [GitHub Pages documentation](https://docs.github.com/en/pages)
2. Review this deployment guide
3. Check browser developer tools for error messages
4. Ensure all file paths are correct and files are uploaded

---

🎉 **Congratulations!** Your AI Platform Hub is now live on GitHub Pages!