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
    Write-Warn "Branche courante = '$currentBranch' (attendue : '$Branch')"
    $confirm = Read-Host "Continuer quand même ? (o/N)"
    if ($confirm -notin @("o", "O", "y", "Y")) { exit 1 }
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
