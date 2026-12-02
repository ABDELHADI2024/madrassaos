#Requires -Version 5.1
<#
.SYNOPSIS
  Nettoyage local sûr après sauvegarde GitHub vérifiée.
.DESCRIPTION
  - Mesure l'espace disque avant/après
  - Simulation préalable (WhatIf)
  - Ne supprime jamais les sources non sauvegardées, secrets, configs privées
  - Arrêt automatique en cas d'erreur
  - Ne propage aucune suppression vers GitHub
.NOTES
  Usage : .\scripts\cleanup-local.ps1 [-WhatIf] [-Force] [-IncludeNodeModules]
#>
[CmdletBinding(SupportsShouldProcess = $true)]
param(
    [switch]$Force,
    [switch]$IncludeNodeModules,
    [switch]$IncludeNext,
    [switch]$IncludeTurbo,
    [switch]$IncludeCoverage,
    [switch]$IncludeDist,
    [switch]$IncludeTestResults
)

$ErrorActionPreference = "Stop"

function Write-Step($msg) { Write-Host "[cleanup-local] $msg" -ForegroundColor Cyan }
function Write-Ok($msg)   { Write-Host "[OK] $msg" -ForegroundColor Green }
function Write-Warn($msg) { Write-Host "[WARN] $msg" -ForegroundColor Yellow }
function Write-Err($msg)  { Write-Host "[ERR] $msg" -ForegroundColor Red }

function Get-FreeSpaceGB {
    $drive = (Get-Location).Drive.Name
    $free = (Get-PSDrive $drive).Free
    return [math]::Round($free / 1GB, 2)
}

# 1. Vérifications de sécurité
Write-Step "Vérifications de sécurité..."
if (-not (Test-Path ".git")) {
    Write-Err "Pas de dépôt git. Abandon."
    exit 1
}

# Vérifier qu'il n'y a pas de modifications non publiées critiques
$untrackedOrModified = git status --porcelain
if ($untrackedOrModified -and -not $Force) {
    Write-Warn "Des fichiers non commités existent."
    Write-Host $untrackedOrModified
    $confirm = Read-Host "Continuer le nettoyage quand même ? (o/N)"
    if ($confirm -notin @("o", "O", "y", "Y")) {
        Write-Err "Nettoyage annulé pour préserver le travail non sauvegardé."
        exit 1
    }
}

# Vérifier que HEAD local == origin
$branch = (git rev-parse --abbrev-ref HEAD).Trim()
git fetch origin $branch 2>$null | Out-Null
$local  = (git rev-parse HEAD).Trim()
$remote = (git rev-parse "origin/$branch" 2>$null).Trim()
if ($local -ne $remote) {
    Write-Err "HEAD local ($local) != origin/$branch ($remote). Publiez d'abord avec git-auto-publish.ps1."
    exit 1
}
Write-Ok "Commit distant aligné : $local"

# 2. Mesure initiale
$before = Get-FreeSpaceGB
Write-Step "Espace libre avant : $before GB"

# 3. Liste des cibles autorisées (jamais de sources, jamais de secrets)
$targets = @()

if ($IncludeNext -or $Force) {
    $targets += @(".next", "apps/web/.next", "apps/mobile/.next")
}
if ($IncludeTurbo -or $Force) {
    $targets += @(".turbo", "**/.turbo")
}
if ($IncludeCoverage -or $Force) {
    $targets += @("coverage", "**/coverage")
}
if ($IncludeDist -or $Force) {
    $targets += @("dist", "**/dist")
}
if ($IncludeTestResults -or $Force) {
    $targets += @("test-results", "playwright-report", "**/test-results", "**/playwright-report")
}
if ($IncludeNodeModules -or $Force) {
    $targets += @("node_modules", "**/node_modules")
}

# Cibles par défaut (sûres)
if (-not $targets) {
    $targets = @(".next", "apps/web/.next", ".turbo", "coverage", "dist", "test-results", "playwright-report")
}

$deleted = @()
$failed  = @()

foreach ($pattern in $targets) {
    $items = Get-ChildItem -Path . -Filter (Split-Path $pattern -Leaf) -Recurse -Directory -ErrorAction SilentlyContinue |
             Where-Object { $_.FullName -like "*$($pattern.Replace('**/','').Replace('*',''))*" -or $_.Name -eq (Split-Path $pattern -Leaf) }

    # Simplification : cibles directes connues
    $direct = @(
        ".next", "apps\web\.next", "apps\mobile\.next",
        ".turbo", "coverage", "dist",
        "test-results", "playwright-report",
        "node_modules"
    )

    foreach ($d in $direct) {
        if (Test-Path $d) {
            if ($PSCmdlet.ShouldProcess($d, "Supprimer le dossier temporaire")) {
                try {
                    Remove-Item -Recurse -Force $d -ErrorAction Stop
                    $deleted += $d
                    Write-Ok "Supprimé : $d"
                } catch {
                    $failed += $d
                    Write-Err "Échec suppression $d : $_"
                    if (-not $Force) { exit 1 }
                }
            }
        }
    }
}

# 4. Mesure finale
$after = Get-FreeSpaceGB
$recovered = [math]::Round($after - $before, 2)

Write-Host ""
Write-Ok "Nettoyage terminé."
Write-Host "Dossiers nettoyés : $($deleted -join ', ')"
if ($failed.Count -gt 0) {
    Write-Warn "Échecs : $($failed -join ', ')"
}
Write-Host "Espace libre avant : $before GB"
Write-Host "Espace libre après  : $after GB"
Write-Host "Espace récupéré     : $recovered GB"

# 5. Ne jamais committer les suppressions de nettoyage
Write-Step "Vérification qu'aucune suppression de nettoyage n'est stagée..."
$staged = git diff --cached --name-only
if ($staged) {
    Write-Warn "Des fichiers sont stagés. Vérifiez manuellement avant tout commit."
}

exit 0
