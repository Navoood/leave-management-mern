$baseUrl = "http://localhost:5000/api"
$mgrLoginBody = @{ email = "manager@test.com"; password = "123456" }
try {
    $mgrAuth = Invoke-RestMethod -Uri "$baseUrl/auth/login" -Method Post -Body ($mgrLoginBody | ConvertTo-Json) -Headers @{"Content-Type" = "application/json" }
    $mgrToken = $mgrAuth.token
}
catch {
    Write-Error "Manager login failed"
    exit
}

$headersMgr = @{ "Content-Type" = "application/json"; "Authorization" = "Bearer $mgrToken" }
$all = Invoke-RestMethod -Uri "$baseUrl/manager/all" -Method Get -Headers $headersMgr

$all | ForEach-Object {
    Write-Output "ID: $($_._id) | Type: $($_.leaveType) | Status: $($_.status) | Comment: $($_.managerComment)"
}
