Param(
  [string]$AppDir = ".",
  [string]$NodeCmd = "npm",
  [string]$AllowedDomain = "seu.edu.bd",
  [string]$DatabaseUrl = "postgresql://postgres:postgres@localhost:5432/seu_cse_hub?schema=public",
  [string]$GoogleClientId = "replace-me",
  [string]$GoogleClientSecret = "replace-me",
  [string]$NextAuthSecret = ""
)
if (-not $NextAuthSecret) {
  try {
    $bytes = New-Object byte[] 32
    (New-Object System.Security.Cryptography.RNGCryptoServiceProvider).GetBytes($bytes)
    $NextAuthSecret = [Convert]::ToBase64String($bytes)
  } catch { $NextAuthSecret = "devsecret_$(Get-Date -UFormat %s)" }
}
Set-Location $AppDir
if (-not (Test-Path ".env")) {
@"
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=$NextAuthSecret
GOOGLE_CLIENT_ID=$GoogleClientId
GOOGLE_CLIENT_SECRET=$GoogleClientSecret
ALLOWED_EMAIL_DOMAIN=$AllowedDomain
DATABASE_URL=$DatabaseUrl
"@ | Out-File -FilePath ".env" -Encoding UTF8 -Force
}
if (Get-Command docker -ErrorAction SilentlyContinue) {
  $exists = docker ps --format '{{.Names}}' | Select-String -Pattern '^seu_cse_pg$'
  if (-not $exists) { docker run -d --name seu_cse_pg -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=seu_cse_hub -p 5432:5432 postgres:16 | Out-Null }
}
if ($NodeCmd -eq "pnpm") { pnpm install } elseif ($NodeCmd -eq "yarn") { yarn install } else { npm install }
try { if ($NodeCmd -eq "pnpm") { pnpm prisma:generate } elseif ($NodeCmd -eq "yarn") { yarn prisma:generate } else { npm run prisma:generate } } catch {}
npx prisma migrate dev --name init --skip-seed | Out-Null
if (Test-Path "prisma/seed.ts" -or Test-Path "prisma/seed.js") {
  if ($NodeCmd -eq "pnpm") { pnpm seed } elseif ($NodeCmd -eq "yarn") { yarn seed } else { npm run seed }
}
if ($NodeCmd -eq "pnpm") { pnpm dev } elseif ($NodeCmd -eq "yarn") { yarn dev } else { npm run dev }
