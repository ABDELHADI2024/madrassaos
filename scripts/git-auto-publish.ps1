#Requires -Version 5.1
<#
.SYNOPSIS
  Publication GitHub First pour SMS PRO.
.DESCRIPTION
  Échec fermé sur divergence Git, fichier sensible ou push non vérifié.
  Le mode DryRun ne modifie ni index, ni historique. Le contrôle des secrets reste partiel.
#>
[CmdletBinding()]
param(
    [Parameter(Mandatory=$true)][string]$Message,
    [string]$PathSpec = ".",
    [string]$Branch = "dev/supabase-live-baseline-integration",
    [switch]$DryRun
)
$ErrorActionPreference = "Stop"
function Fail([string]$reason) { Write-Error $reason; exit 1 }
function Run-GitCmd([string[]]$arguments) {
    $output = & git @arguments
    if ($LASTEXITCODE -ne 0) { throw "Échec de git $($arguments -join ' ')" }
    return $output
}
try {
    if (-not (Test-Path -LiteralPath ".git")) { Fail "Dépôt Git absent." }
    $root = (Run-GitCmd @("rev-parse","--show-toplevel") | Out-String).Trim()
    if ((Resolve-Path ".").Path.TrimEnd('\','/') -ne $root.TrimEnd('\','/')) { Fail "Exécuter depuis la racine Git." }
    $actualBranch = (Run-GitCmd @("branch","--show-current") | Out-String).Trim()
    if ($actualBranch -ne $Branch) { Fail "Branche inattendue : $actualBranch" }
    $origin = (Run-GitCmd @("remote","get-url","origin") | Out-String).Trim()
    if ($origin -notmatch '^(https://github\.com/|git@github\.com:|ssh://git@github\.com/)(?i:ABDELHADI2024/madrassaos)(?:\.git)?/?$') {
        Fail "Remote GitHub inattendu."
    }
    if ([IO.Path]::IsPathRooted($PathSpec) -or $PathSpec.StartsWith("-") -or $PathSpec -match '(^|[\\/])\.\.([\\/]|$)') {
        Fail "PathSpec interdit."
    }
    Run-GitCmd @("fetch","origin",$Branch) | Out-Null
    $local = (Run-GitCmd @("rev-parse","HEAD") | Out-String).Trim()
    $remote = (Run-GitCmd @("rev-parse","refs/remotes/origin/$Branch") | Out-String).Trim()
    if ($local -ne $remote) { Fail "Divergence Git : synchroniser sans écraser les travaux concurrents." }
    if ($DryRun) {
        Write-Host "[SIMULATION] Pas de staging, commit ni push."
        Run-GitCmd @("status","--short") | ForEach-Object { Write-Host $_ }
        exit 0
    }
    $status = @(Run-GitCmd @("status","--porcelain","--untracked-files=all"))
    if ($status.Count -eq 0 -or -not ($status -join "").Trim()) {
        Write-Host "Aucun changement ; commit déjà vérifié : $remote"
        exit 0
    }
    Run-GitCmd @("add","--",$PathSpec) | Out-Null
    $staged = @(Run-GitCmd @("diff","--cached","--name-only","--diff-filter=ACMRD"))
    if ($staged.Count -eq 0 -or -not ($staged -join "").Trim()) { Fail "Aucun fichier réellement indexé." }
    foreach ($f in $staged) {
        $normalized = $f.Replace('\','/')
        if ($normalized -match '(^|/)(\.env($|\.)|node_modules/|\.next/|playwright/\.auth/|test-results/|playwright-report/)' -or
            $normalized -match '(?i)(\.pem$|\.key$|\.p12$|\.pfx$|(^|/)(credentials|secrets?)(\.|/|$))') {
            Fail "Fichier à risque dans l'index : $normalized"
        }
    }
    Run-GitCmd @("diff","--cached","--check") | Out-Null
    $patch = (Run-GitCmd @("diff","--cached","--unified=0","--no-ext-diff") | Out-String)
    if ($patch -match '(?i)-----BEGIN [A-Z ]*PRIVATE KEY-----|sb_secret_[A-Za-z0-9_-]+|gh[pousr]_[A-Za-z0-9_]{20,}|sk-[A-Za-z0-9]{20,}') {
        Fail "Signature de secret possible : inspection requise."
    }
    Run-GitCmd @("commit","-m",$Message) | Out-Null
    $newCommit = (Run-GitCmd @("rev-parse","HEAD") | Out-String).Trim()
    Run-GitCmd @("push","origin","HEAD:refs/heads/$Branch") | Out-Null
    Run-GitCmd @("fetch","origin",$Branch) | Out-Null
    $verified = (Run-GitCmd @("rev-parse","refs/remotes/origin/$Branch") | Out-String).Trim()
    if ($newCommit -ne $verified) { Fail "Le HEAD GitHub ne correspond pas au commit local." }
    Write-Host "PUBLICATION_OK commit=$verified fichiers=$($staged.Count)"
    Write-Host "https://github.com/ABDELHADI2024/madrassaos/commit/$verified"
    exit 0
} catch { Fail "$_" }
