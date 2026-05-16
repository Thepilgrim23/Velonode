# Git / GitHub Push Instructions for VeloNode

Follow these steps locally (PowerShell or Bash) to create a remote repo on GitHub and push the scaffold we generated.

1) Verify Git and Node are installed:

```powershell
# Windows PowerShell
git --version
node --version
npm --version
```

2) Configure your Git identity (once):

```bash
git config --global user.email "you@example.com"
git config --global user.name "Your Name"
```

3) Initialize, commit, and push (quick):

```bash
# from repository root (velonode)
./scripts/init-repo.ps1 -GitHubUser "YOUR_GITHUB_USERNAME" -RepoName "velonode" -RemoteType ssh -Branch main
```

Notes:
- The script will initialize a local repo (if none exists), create a commit, optionally add a remote, and push.
- If you prefer the GitHub web UI: create a repository named `velonode` under your account, then run:

```bash
git remote add origin git@github.com:YOUR_GITHUB_USERNAME/velonode.git
git push -u origin main
```

4) Create the live link:
- After successful push, your live repo URL will be: `https://github.com/YOUR_GITHUB_USERNAME/velonode`.
- To deploy on Vercel, connect that GitHub repository in Vercel and it will provide a live preview/production URL.

Troubleshooting:
- If `git` is not found, install it: https://git-scm.com/downloads
- If push fails due to permissions, ensure your SSH key or HTTPS credentials are configured with GitHub.
- To create the remote repository via CLI, install `gh` and run:

```bash
gh repo create YOUR_GITHUB_USERNAME/velonode --public --source=. --remote=origin --push
```

If you'd like, provide your GitHub username and I can produce the exact single-line commands to run, or guide you step-by-step while you run them locally.