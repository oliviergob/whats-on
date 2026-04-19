# Run this once on a new Windows machine to set up the dev environment prerequisites.

$ErrorActionPreference = "Stop"

# --- .gitconfig ---
$gitconfig = "$env:USERPROFILE\.gitconfig"
if (-not (Test-Path $gitconfig)) {
    New-Item -Path $gitconfig -ItemType File | Out-Null
    Write-Host "Created .gitconfig"
}

function Test-GitConfigValue($Path, $Section, $Key, $Value = $null) {
    $inSection = $false
    foreach ($line in (Get-Content $Path -ErrorAction SilentlyContinue)) {
        if ($line -match '^\[(\w+)\]') { $inSection = $Matches[1] -eq $Section }
        if ($inSection -and $line -match "^\s*$Key\s*=\s*(.+)") {
            if (-not $Value -or $Matches[1].Trim() -eq $Value) { return $true }
        }
    }
    return $false
}

function Add-GitConfigEntry($Path, $Section, $Key, $Value) {
    Add-Content -Path $Path -Value "`n[$Section]`n    $Key = $Value"
}

if (-not (Test-GitConfigValue $gitconfig 'user' 'name')) {
    Add-GitConfigEntry $gitconfig 'user' 'name' (Read-Host 'Git user.name')
}
if (-not (Test-GitConfigValue $gitconfig 'user' 'email')) {
    Add-GitConfigEntry $gitconfig 'user' 'email' (Read-Host 'Git user.email')
}
if (-not (Test-GitConfigValue $gitconfig 'init' 'defaultBranch')) {
    Add-GitConfigEntry $gitconfig 'init' 'defaultBranch' 'main'
}
if (-not (Test-GitConfigValue $gitconfig 'safe' 'directory' '/home/devuser/workspace')) {
    Add-GitConfigEntry $gitconfig 'safe' 'directory' '/home/devuser/workspace'
}

Write-Host "gitconfig OK"

# --- SSH key ---
$sshDir = "$env:USERPROFILE\.ssh"
$keyFile = "$sshDir\id_ed25519"
if (-not (Test-Path $keyFile)) {
    if (-not (Test-Path $sshDir)) {
        New-Item -Path $sshDir -ItemType Directory | Out-Null
    }
    ssh-keygen -t ed25519 -f $keyFile -N '""'
    Write-Host "SSH key generated: $keyFile"
    Write-Host "Public key:"
    Get-Content "$keyFile.pub"
} else {
    Write-Host "SSH key OK ($keyFile)"
}

# --- .claude.dev ---
$claudeDir = "$env:USERPROFILE\.claude.dev"
if (-not (Test-Path $claudeDir)) {
    New-Item -Path $claudeDir -ItemType Directory | Out-Null
    Write-Host "Created .claude.dev"
} else {
    Write-Host ".claude.dev OK"
}

Write-Host "`nSetup complete. You can now open the dev container."
