# Git Quick Start Guide

This guide will help you push your payment checkout project to GitHub.

## 📋 Prerequisites

- Git installed on your machine
- GitHub account
- Repository created on GitHub (empty)

## 🚀 Step 1: Initialize Git (if not already initialized)

```bash
cd payment-frontend
git init
```

## 📝 Step 2: Add All Files

```bash
git add .
```

## 💾 Step 3: Create Initial Commit

```bash
git commit -m "Initial commit: Payment checkout frontend with React, Vite, and i18n support"
```

## 🔗 Step 4: Connect to GitHub Repository

Replace `YOUR_USERNAME` and `YOUR_REPO_NAME` with your actual GitHub username and repository name:

```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
```

Or if using SSH:

```bash
git remote add origin git@github.com:YOUR_USERNAME/YOUR_REPO_NAME.git
```

## 🚀 Step 5: Push to GitHub

```bash
git branch -M main
git push -u origin main
```

## 📚 Common Git Commands

### Check Status
```bash
git status
```

### View Changes
```bash
git diff
```

### Add Specific Files
```bash
git add path/to/file.js
```

### Commit Changes
```bash
git commit -m "Your commit message here"
```

### Push Changes
```bash
git push
```

### Pull Latest Changes
```bash
git pull
```

### Create New Branch
```bash
git checkout -b feature-name
```

### Switch Branches
```bash
git checkout main
```

### View Commit History
```bash
git log --oneline
```

## 🔄 Making Updates After Initial Push

1. Make your changes to files
2. Check what changed:
   ```bash
   git status
   ```
3. Add changed files:
   ```bash
   git add .
   ```
4. Commit with a descriptive message:
   ```bash
   git commit -m "Add Russian translations and navbar component"
   ```
5. Push to GitHub:
   ```bash
   git push
   ```

## 📦 .gitignore

Your project already includes a `.gitignore` file that excludes:
- `node_modules/` - Dependencies (too large)
- `dist/` - Build output (generated)
- `.env` and `*.local` - Environment variables
- Editor-specific files

## 🆘 Troubleshooting

### Authentication Issues
If prompted for username/password, you may need to use a Personal Access Token:
1. Go to GitHub → Settings → Developer settings → Personal access tokens
2. Generate new token with `repo` scope
3. Use token as password when prompted

### Remote Already Exists
If you get "remote origin already exists":
```bash
git remote set-url origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
```

### Merge Conflicts
If you have merge conflicts:
```bash
git pull --rebase
# Resolve conflicts in your editor
git add .
git rebase --continue
git push
```

## 📄 Sample Commit Messages

Good commit message examples:
- ✅ "Add Russian language support to checkout flow"
- ✅ "Fix validation errors on payment step"
- ✅ "Update README with installation instructions"
- ✅ "Refactor components into separate files"
- ❌ "update" (too vague)
- ❌ "fixed stuff" (not descriptive)

## 🎯 Best Practices

1. **Commit often** - Make small, logical commits
2. **Write clear messages** - Describe what and why
3. **Pull before push** - Always pull latest changes first
4. **Use branches** - Create feature branches for major changes
5. **Review before commit** - Check `git status` and `git diff`

---

For more information, visit: https://git-scm.com/doc
