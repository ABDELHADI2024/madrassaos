#Requires -Version 5.1
<#
.SYNOPSIS
  Publication progressive GitHub First pour SMS PRO.
.DESCRIPTION
  - Vérifie le dépôt distant et la branche
  - Commit + push d'un lot cohérent
  - Vérifie que le commit est bien présent sur le remote
  - Ne force jamais (pas de --force)
  - Refuse de publier des secrets évidents
.NOTES
  À exécuter depuis la racine du dépôt local.
  Usage : .\scripts\git-auto-publish.ps1 -Message "feat: ..." [-PathSpec "."]
#>
[CmdletBinding()]
param(
    [Parameter(Mandatory = $true)]
    [string]$Message,

    [string]$PathSpec = ".",

    [string]$Branch = "dev/supabase-live-baseline-integration",

    [switch]$DryRun
)

$ErrorActionPreference = "Stop"

function Write-Step($msg) { Write-Host "[git-auto-publish] $msg" -ForegroundColor Cyan }
function Write-Ok($msg)   { Write-Host "[OK] $msg" -ForegroundColor Green }
function Write-Warn($msg) { Write-Host "[WARN] $msg" -ForegroundColor Yellow }
function Write-Err($msg)  { Write-Host "[ERR] $msg" -ForegroundColor Red }

# 1. Vérifications de base
Write-Step "Vérification du dépôt local..."
if (-not (Test-Path ".git")) {
    Write-Err "Ce script doit être exécuté à la racine d'un dépôt git."
    exit 1
}

$currentBranch = (git rev-parse --abbrev-ref HEAD).Trim()
if ($currentBranch -ne $Branch) {
    Write-Err "Branche inattendue : $currentBranch ; attendu : $Branch"
    exit 1
}
$origin = (git remote get-url origin).Trim()
if ($LASTEXITCODE -ne 0 -or $origin -notmatch '^(https://github\.com/|git@github\.com:|ssh://git@github\.com/)(?i:ABDELHADI2024/madrassaos)(?:\.git)?/?

# 2. Récupération de l'état distant
Write-Step "Récupération de l'état distant (fetch)..."
git fetch origin $Branch 2>&1 | Out-Null
if ($LASTEXITCODE -ne 0) { Write-Err 'Impossible de récupérer le dépôt distant.'; exit 1 }
$remoteHead = (git rev-parse "origin/$Branch" 2>$null).Trim()
$localHead  = (git rev-parse HEAD).Trim()
Write-Step "Local HEAD  : $localHead"
Write-Step "Remote HEAD : $remoteHead"

if ($localHead -ne $remoteHead) {
    Write-Err "Divergence locale/distante. Réconcilier sans écraser les travaux concurrents."
    exit 1
}

# 3. Détection des changements
Write-Step "Analyse des changements..."
$status = git status --porcelain
if (-not $status) {
    Write-Ok "Aucun changement à publier."
    exit 0
}

# 4. Protection basique contre les secrets
$forbidden = @(".env", ".env.local", ".env.*.local", "*.pem", "*secret*", "*credentials*")
$riskFiles = @()
foreach ($line in ($status -split "`n")) {
    if ($line -match "^..\s+(.+)$") {
        $f = $Matches[1].Trim()
        foreach ($pat in $forbidden) {
            if ($f -like $pat) { $riskFiles += $f }
        }
    }
}
if ($riskFiles.Count -gt 0) {
    Write-Err "Fichiers potentiellement secrets détectés :"
    $riskFiles | ForEach-Object { Write-Host "  - $_" }
    Write-Err "Publication annulée. Retirez ces fichiers de l'index."
    exit 1
}

# 5. Simulation (lecture seule) puis staging + contrôle des fichiers effectivement indexés.
if ($DryRun) {
    Write-Warn "SIMULATION : aucune modification de l'index, aucun commit, aucun push."
    git status --short
    exit 0
}
Write-Step "Staging ($PathSpec)..."
git add -- $PathSpec
if ($LASTEXITCODE -ne 0) { Write-Err "git add a échoué"; exit 1 }
$staged = @(git diff --cached --name-only --diff-filter=ACMRD)
if ($LASTEXITCODE -ne 0) { Write-Err "Impossible d'inspecter l'index"; exit 1 }
if ($staged.Count -eq 0) { Write-Err "Aucun fichier indexé ; publication non vérifiée."; exit 1 }
foreach ($f in $staged) {
    $normalized = $f.Replace('\','/')
    if ($normalized -match '(^|/)(\.env($|\.)|node_modules/|\.next/|playwright/\.auth/|test-results/|playwright-report/)' -or
        $normalized -match '(?i)(\.pem$|\.key$|\.p12$|\.pfx$|(^|/)(credentials|secrets?)(\.|/|$))') {
        Write-Err "Fichier interdit indexé : $normalized"; exit 1
    }
}
git diff --cached --check
if ($LASTEXITCODE -ne 0) { Write-Err "Contrôle des ajouts en erreur."; exit 1 }
$patch = (git diff --cached --unified=0 --no-ext-diff | Out-String)
if ($LASTEXITCODE -ne 0) { Write-Err "Impossible de lire les changements indexés."; exit 1 }
if ($patch -match '(?i)-----BEGIN [A-Z ]*PRIVATE KEY-----|sb_secret_[A-Za-z0-9_-]+|gh[pousr]_[A-Za-z0-9_]{20,}|sk-[A-Za-z0-9]{20,}') {
    Write-Err "Signature de secret possible ; publication annulée."; exit 1
}
Write-Step "Commit..."
git commit -m $Message
if ($LASTEXITCODE -ne 0) {
    Write-Err "Commit échoué. Ne pas annoncer une publication."
    exit 1
}
$newCommit = (git rev-parse HEAD).Trim()
Write-Ok "Commit local créé : $newCommit"

# 6. Push (jamais --force)
Write-Step "Push vers origin/$Branch..."
git push origin HEAD:$Branch
if ($LASTEXITCODE -ne 0) {
    Write-Err "Push échoué. Aucun push forcé n'est autorisé."
    exit 1
}

# 7. Vérification distante
Write-Step "Vérification du commit distant..."
git fetch origin $Branch
if ($LASTEXITCODE -ne 0) { Write-Err "Impossible de confirmer la publication distante"; exit 1 }
$remoteAfter = (git rev-parse "origin/$Branch").Trim()
if ($remoteAfter -ne $newCommit) {
    Write-Err "Le commit distant ($remoteAfter) ne correspond pas au commit local ($newCommit)."
    exit 1
}

Write-Ok "Publication réussie."
Write-Host "Commit distant vérifié : $remoteAfter"
Write-Host "URL : https://github.com/ABDELHADI2024/madrassaos/commit/$remoteAfter"
exit 0
) {
    Write-Err "Dépôt distant incorrect ou inaccessible."
    exit 1
}
if ($PathSpec -match '(^|[\\/])\.\.([\\/]|$)' -or [IO.Path]::IsPathRooted($PathSpec) -or $PathSpec.StartsWith("-")) {
    Write-Err "PathSpec interdit."
    exit 1
}

# 2. Récupération de l'état distant
Write-Step "Récupération de l'état distant (fetch)..."
git fetch origin $Branch 2>&1 | Out-Null
$remoteHead = (git rev-parse "origin/$Branch" 2>$null).Trim()
$localHead  = (git rev-parse HEAD).Trim()
Write-Step "Local HEAD  : $localHead"
Write-Step "Remote HEAD : $remoteHead"

if ($localHead -ne $remoteHead) {
    Write-Warn "Le local n'est pas aligné avec origin/$Branch."
    Write-Step "Tentative de rebase/pull..."
    git pull --rebase origin $Branch
    if ($LASTEXITCODE -ne 0) {
        Write-Err "Conflit ou échec du pull --rebase. Résolvez manuellement puis relancez."
        exit 1
    }
}

# 3. Détection des changements
Write-Step "Analyse des changements..."
$status = git status --porcelain
if (-not $status) {
    Write-Ok "Aucun changement à publier."
    exit 0
}

# 4. Protection basique contre les secrets
$forbidden = @(".env", ".env.local", ".env.*.local", "*.pem", "*secret*", "*credentials*")
$riskFiles = @()
foreach ($line in ($status -split "`n")) {
    if ($line -match "^..\s+(.+)$") {
        $f = $Matches[1].Trim()
        foreach ($pat in $forbidden) {
            if ($f -like $pat) { $riskFiles += $f }
        }
    }
}
if ($riskFiles.Count -gt 0) {
    Write-Err "Fichiers potentiellement secrets détectés :"
    $riskFiles | ForEach-Object { Write-Host "  - $_" }
    Write-Err "Publication annulée. Retirez ces fichiers de l'index."
    exit 1
}

# 5. Staging + commit
Write-Step "Staging ($PathSpec)..."
git add $PathSpec
if ($LASTEXITCODE -ne 0) { Write-Err "git add a échoué"; exit 1 }

if ($DryRun) {
    Write-Warn "DryRun : commit et push non effectués."
    git status
    exit 0
}

Write-Step "Commit..."
git commit -m $Message
if ($LASTEXITCODE -ne 0) {
    Write-Warn "Rien à committer ou commit échoué."
    exit 0
}

$newCommit = (git rev-parse HEAD).Trim()
Write-Ok "Commit local créé : $newCommit"

# 6. Push (jamais --force)
Write-Step "Push vers origin/$Branch..."
git push origin HEAD:$Branch
if ($LASTEXITCODE -ne 0) {
    Write-Err "Push échoué. Aucun push forcé n'est autorisé."
    exit 1
}

# 7. Vérification distante
Write-Step "Vérification du commit distant..."
git fetch origin $Branch
$remoteAfter = (git rev-parse "origin/$Branch").Trim()
if ($remoteAfter -ne $newCommit) {
    Write-Err "Le commit distant ($remoteAfter) ne correspond pas au commit local ($newCommit)."
    exit 1
}

Write-Ok "Publication réussie."
Write-Host "Commit distant vérifié : $remoteAfter"
Write-Host "URL : https://github.com/ABDELHADI2024/madrassaos/commit/$remoteAfter"
exit 0
