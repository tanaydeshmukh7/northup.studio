<#
.SYNOPSIS
    Creates a new numbered video project folder inside video-projects/ from _TEMPLATE_PROJECT.
.EXAMPLE
    .\new-video-project.ps1 -Slug "arulis-case-study" -Title "Arulis Brand Breakdown"
#>
param(
    [Parameter(Mandatory = $true)]
    [ValidatePattern('^[a-z0-9]+(?:-[a-z0-9]+)*$')]
    [string]$Slug,

    [Parameter(Mandatory = $false)]
    [string]$Title
)

$ErrorActionPreference = 'Stop'
$baseDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$templateDir = Join-Path $baseDir '_TEMPLATE_PROJECT'

if (-not (Test-Path $templateDir)) {
    throw "Template folder not found at $templateDir"
}

$existingNums = Get-ChildItem -Path $baseDir -Directory |
    Where-Object { $_.Name -match '^(\d{3})_' } |
    ForEach-Object { [int]$Matches[1] }

$nextNum = if ($existingNums) { ($existingNums | Measure-Object -Maximum).Maximum + 1 } else { 1 }
$prefix = '{0:D3}' -f $nextNum
$projectId = "${prefix}_${Slug}"
$targetDir = Join-Path $baseDir $projectId

if (Test-Path $targetDir) {
    throw "Project folder already exists: $targetDir"
}

Copy-Item -Path $templateDir -Destination $targetDir -Recurse

$resolvedTitle = if ($Title) { $Title } else { ($Slug -replace '-', ' ').ToUpperInvariant() }
$briefPath = Join-Path $targetDir 'PROJECT_BRIEF.md'
if (Test-Path $briefPath) {
    $brief = Get-Content -Path $briefPath -Raw
    $brief = $brief.Replace('{{PROJECT_ID}}', $projectId).Replace('{{PROJECT_TITLE}}', $resolvedTitle)
    Set-Content -Path $briefPath -Value $brief -Encoding UTF8
}

Write-Host "Created video project: $targetDir" -ForegroundColor Green
