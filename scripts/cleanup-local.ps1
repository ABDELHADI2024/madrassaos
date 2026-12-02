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
  Usage : .\scripts\cleanup-local.ps1 [-Apply] [-WhatIf] [-IncludeNodeModules]
#>
[CmdletBinding(SupportsShouldProcess = $true)]
param(
    [switch]$Apply,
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
$untrackedOrModified = git status --porcelain --untracked-files=all
if ($untrackedOrModified) {
    Write-Err "Travail non publié détecté : nettoyage annulé."
    exit 1
}
# Vérifier que HEAD local == origin
$branch = (git rev-parse --abbrev-ref HEAD).Trim()
git fetch origin $branch 2>$null | Out-Null
if ($LASTEXITCODE -ne 0) { Write-Err 'Fetch impossible.'; exit 1 }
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

if ($IncludeNext) {
    $targets += @(".next", "apps/web/.next", "apps/mobile/.next")
}
if ($IncludeTurbo) {
    $targets += @(".turbo", "**/.turbo")
}
if ($IncludeCoverage) {
    $targets += @("coverage", "**/coverage")
}
if ($IncludeDist) {
    $targets += @("dist", "**/dist")
}
if ($IncludeTestResults) {
    $targets += @("test-results", "playwright-report", "**/test-results", "**/playwright-report")
}
if ($IncludeNodeModules) {
    $targets += @("node_modules", "**/node_modules")
}

# Cibles par défaut (sûres)
if (-not $targets) {
    $targets = @(".next", "apps/web/.next", ".turbo", "coverage", "dist", "test-results", "playwright-report")
}

$deleted = @()
$failed  = @()

# Les cibles sont strictement les dossiers explicitement sélectionnés.
# Un mode simulation sans -Apply ne supprime jamais de fichiers.
$direct = @()
if ($IncludeNext) { $direct += @(".next","apps/web/.next","apps/mobile/.next") }
if ($IncludeTurbo) { $direct += @(".turbo","apps/web/.turbo") }
if ($IncludeCoverage) { $direct += @("coverage","apps/web/coverage") }
if ($IncludeDist) { $direct += @("dist","apps/web/dist") }
if ($IncludeTestResults) { $direct += @("test-results","playwright-report","apps/web/test-results","apps/web/playwright-report") }
if ($IncludeNodeModules) { $direct += @("node_modules","apps/web/node_modules","apps/mobile/node_modules") }
if ($direct.Count -eq 0) { $direct = @(".next","apps/web/.next",".turbo","apps/web/.turbo") }
$root = (Resolve-Path ".").Path
foreach ($d in ($direct | Select-Object -Unique)) {
    $absolute = Join-Path $root $d
    if (-not (Test-Path -LiteralPath $absolute)) { continue }
    $target = Get-Item -LiteralPath $absolute -Force
    if (-not $target.PSIsContainer) { Write-Err "Cible non dossier : $d"; exit 1 }
    if (($target.Attributes -band [IO.FileAttributes]::ReparsePoint) -ne 0) {
        Write-Err "Lien symbolique ou jonction refusé : $d"; exit 1
    }
    $links = @(Get-ChildItem -LiteralPath $absolute -Recurse -Force -ErrorAction Stop | Where-Object {
        ($_.Attributes -band [IO.FileAttributes]::ReparsePoint) -ne 0
    })
    if ($links.Count -gt 0) { Write-Err "Lien dans le dossier : $d"; exit 1 }
    $tracked = @(git ls-files -- $d)
    if ($LASTEXITCODE -ne 0 -or $tracked.Count -gt 0) {
        Write-Err "Fichiers suivis par Git ou erreur : $d"; exit 1
    }
    $untracked = @(git ls-files --others --exclude-standard -- $d)
    if ($LASTEXITCODE -ne 0 -or $untracked.Count -gt 0) {
        Write-Err "Fichiers non ignorés ou erreur : $d"; exit 1
    }
    if (-not $Apply) { Write-Step "SIMULATION : supprimerait $d"; continue }
    if ($PSCmdlet.ShouldProcess($absolute, "Supprimer artefacts générés")) {
        Remove-Item -LiteralPath $absolute -Recurse -Force -ErrorAction Stop
        $deleted += $d
        Write-Ok "Supprimé : $d"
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
