$ErrorActionPreference = 'Stop'

$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $Root

function Get-PythonRunner {
    $py = Get-Command py -ErrorAction SilentlyContinue
    if ($py) {
        return @{ File = $py.Source; Args = @('-3') }
    }

    $python = Get-Command python -ErrorAction SilentlyContinue
    if ($python) {
        return @{ File = $python.Source; Args = @() }
    }

    $python3 = Get-Command python3 -ErrorAction SilentlyContinue
    if ($python3) {
        return @{ File = $python3.Source; Args = @() }
    }

    return $null
}

function Test-PortFree($Port) {
    $listener = $null
    try {
        $listener = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Loopback, $Port)
        $listener.Start()
        return $true
    }
    catch {
        return $false
    }
    finally {
        if ($listener) {
            $listener.Stop()
        }
    }
}

$runner = Get-PythonRunner
if (-not $runner) {
    Write-Host 'Python was not found. Install Python, then run this script again.' -ForegroundColor Yellow
    Write-Host 'Fallback: open index.html directly in a browser.'
    exit 1
}

$port = 8000
while (-not (Test-PortFree $port)) {
    $port += 1
    if ($port -gt 8010) {
        throw 'No free port found between 8000 and 8010.'
    }
}

$arguments = @($runner.Args + @('-m', 'http.server', "$port", '--bind', '127.0.0.1'))
$process = Start-Process -FilePath $runner.File -ArgumentList $arguments -WorkingDirectory $Root -WindowStyle Hidden -PassThru
$url = "http://127.0.0.1:$port/"

Write-Host "Peloponnesian War map server started on $url"
Write-Host "Server process id: $($process.Id)"
Write-Host "To stop it later, run: Stop-Process -Id $($process.Id)"

Start-Process $url
