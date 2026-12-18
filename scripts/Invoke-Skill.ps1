<#
.SYNOPSIS
PowerShell runner for standalone skill repository gro-google-search-ads-exact-negatives.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/gro-google-search-ads-exact-negatives'
)

$ErrorActionPreference = 'Stop'
$SkillId = '328'
$SkillSlug = 'gro-google-search-ads-exact-negatives'
$RepoUrl = 'https://github.com/vbc-official/gro-google-search-ads-exact-negatives.git'

$RequiredInputs = @(
    @{ Field = 'Search Terms Report (30-90d)'; Detail = 'CSV export with Query, Match Type, Impressions, Clicks, Cost, Conversions, and Conversion Value.' },
    @{ Field = 'Campaign & Bidding Settings'; Detail = 'Current bid strategies (Max Conversions, tCPA, tROAS), match types, and daily budgets.' },
    @{ Field = 'Offer & Landing Page Map'; Detail = 'List of core commercial intents and their corresponding dedicated landing page URLs.' },
    @{ Field = 'Disqualified Intent List'; Detail = 'Known non-converting modifiers (e.g., free, jobs, salary, login, pdf, diy, tutorial).' }
)
$Checklist = @(
    'N-gram waste analysis quantifying recoverable monthly ad spend.',
    'Categorized shared negative keyword lists ready for Google Ads Editor upload.',
    'Restructured Brand vs. Non-Brand campaign and ad group map.',
    'Weekly Search Terms SOP with promotion and negation thresholds.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'High-Intent Google Search Campaigns and Negative Keyword Hygiene'
            Category = 'Growth, Paid Ads & CRO'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
