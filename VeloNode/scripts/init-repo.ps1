param(
  [string]$RepoName = "velonode",
  [string]$GitHubUser = "",
  [ValidateSet("ssh","https")][string]$RemoteType = "ssh",
  [string]$Branch = "main",
  [string]$CommitMessage = "chore: initial scaffold"
)

function Abort($msg){ Write-Error $msg; exit 1 }

# Check for git
if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
  Abort "Git is not installed or not in PATH. Install Git: https://git-scm.com/downloads"
}

# Ensure we're in repository root
$root = Resolve-Path -Path "$(Split-Path -Path $MyInvocation.MyCommand.Definition -Parent)\.." | Select-Object -ExpandProperty Path
Set-Location -Path $root

if (-not (Test-Path ".git")) {
  git init
  git checkout -b $Branch
  git add --all
  git commit -m $CommitMessage
  Write-Host "Initialized local git repository and created commit."
} else {
  Write-Host ".git already exists. Skipping init."
}

if ($GitHubUser -ne "") {
  if ($RemoteType -eq "ssh") {
    $remoteUrl = "git@github.com:$GitHubUser/$RepoName.git"
  } else {
    $remoteUrl = "https://github.com/$GitHubUser/$RepoName.git"
  }

  try {
    git remote add origin $remoteUrl
  } catch {
    Write-Warning "Remote 'origin' may already exist. Skipping remote add."
  }

  Write-Host "To create a remote repository on GitHub, either:
  - Use the GitHub web UI: https://github.com/new (create a repo named '$RepoName'), or
  - Use the GitHub CLI: gh repo create $GitHubUser/$RepoName --public --source=. --remote=origin --push"

  Write-Host "Attempting to push to origin/$Branch..."
  git push -u origin $Branch
  if ($LASTEXITCODE -ne 0) {
    Write-Warning "Push failed. Ensure remote repo exists and you have push access."
  } else {
    Write-Host "Pushed to $remoteUrl"
    Write-Host "Repository URL: https://github.com/$GitHubUser/$RepoName"
  }
} else {
  Write-Host "No GitHub user provided. To push, run:
    git remote add origin <git@github.com:USER/REPO.git>
    git push -u origin $Branch"
}
