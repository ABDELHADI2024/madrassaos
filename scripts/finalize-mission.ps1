#Requires -Version 5.1
<#
.SYNOPSIS
  Finalisation de mission SMS PRO — publication + nettoyage + rapport.
.DESCRIPTION
  1. Publication progressive (git-auto-publish)
  2. Vérification du commit distant
  3. Nettoyage local sûr
  4. Génération d'un rapport de fin de mission
.NOTES
  Usage : .\scripts\finalize-mission.ps1 -Message "chore: fin de lot X" [-SkipCleanup]
#>
[CmdletBinding()]
param(
    [Parameter(Mandatory = $true)]
    [string]$Message,

    [switch]$SkipCleanup,
    [switch]$IncludeNodeModules
)

$ErrorActionPreference = "Stop"
$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path

function Write-Step($msg) { Write-Host "[finalize-mission] $msg" -ForegroundColor Cyan }
function Write-Ok($msg)   { Write-Host "[OK] $msg" -ForegroundColor Green }
function Write-Err($msg)  { Write-Host "[ERR] $msg" -ForegroundColor Red }

Write-Step "=== FINALISATION DE MISSION SMS PRO ==="
Write-Host "Date : $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')"

# 1. Publication
Write-Step "1/4 — Publication GitHub..."
& "$scriptDir\git-auto-publish.ps1" -Message $Message
if ($LASTEXITCODE -ne 0) {
    Write-Err "Échec de la publication. Mission non finalisée."
    exit 1
}

$remoteCommit = (git rev-parse "origin/$((git rev-parse --abbrev-ref HEAD).Trim())").Trim()
Write-Ok "Commit distant : $remoteCommit"

# 2. Rapport minimal
Write-Step "2/4 — Génération du rapport de fin de lot..."
$reportPath = "reports/MISSION-LOT-$(Get-Date -Format 'yyyyMMdd-HHmmss').md"
$reportDir = Split-Path $reportPath -Parent
if (-not (Test-Path $reportDir)) { New-Item -ItemType Directory -Path $reportDir | Out-Null }

$report = @"
# Rapport de lot — SMS PRO

**Date** : $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')
**Branche** : $((git rev-parse --abbrev-ref HEAD).Trim())
**Commit distant du code** : $remoteCommit
**URL** : https://github.com/ABDELHADI2024/madrassaos/commit/$remoteCommit

## Message de commit
$Message

## Vérifications
- [x] Push réussi
- [x] Commit distant vérifié
- [x] Contrôles automatisés limités des noms et signatures sensibles ; audit humain requis

## Nettoyage
$(if ($SkipCleanup) { "Nettoyage ignoré (-SkipCleanup)" } else { "Nettoyage programmé après publication du rapport" })

## Prochaines étapes
Continuer la mission globale selon PROJECT-STATUS.md et AGENTS.md.
"@

Set-Content -Path $reportPath -Value $report -Encoding UTF8
Write-Ok "Rapport écrit : $reportPath"

# 3. Publier aussi le rapport
Write-Step "3/4 — Publication du rapport..."
git add -f -- $reportPath
if ($LASTEXITCODE -ne 0) { Write-Err "Indexation du rapport impossible : nettoyage annulé."; exit 1 }
& "$scriptDir\git-auto-publish.ps1" -Message "docs: rapport de lot $(Split-Path $reportPath -Leaf)" -PathSpec $reportPath
if ($LASTEXITCODE -ne 0) {
    Write-Err "Le rapport n'a pas été publié : nettoyage annulé."
    exit 1
}

# 4. Nettoyage
if (-not $SkipCleanup) {
    Write-Step "4/4 — Nettoyage local..."
    $cleanupArgs = @{}
    if ($IncludeNodeModules) { $cleanupArgs.IncludeNodeModules = $true }
    & "$scriptDir\cleanup-local.ps1" -Apply @cleanupArgs
    if ($LASTEXITCODE -ne 0) { Write-Err "Nettoyage en échec."; exit 1 }
} else {
    Write-Step "4/4 — Nettoyage ignoré."
}

Write-Host ""
Write-Ok "=== MISSION LOT FINALISÉE ==="
$remoteCommit = (git rev-parse "origin/$((git rev-parse --abbrev-ref HEAD).Trim())").Trim()
Write-Host "Dernier commit distant : $remoteCommit"
Write-Host "Lien GitHub : https://github.com/ABDELHADI2024/madrassaos/commit/$remoteCommit"
exit 0
