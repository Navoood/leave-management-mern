$baseUrl = "http://localhost:5000/api"

# 1. Register Employee
Write-Host "Registering Employee..."
$empBody = @{ name="Test Employee"; email="employee@test.com"; password="123456"; role="employee" }
try {
    $regEmp = Invoke-RestMethod -Uri "$baseUrl/auth/register" -Method Post -Body ($empBody | ConvertTo-Json) -Headers @{"Content-Type"="application/json"}
    Write-Host "Employee Registered: $($regEmp | ConvertTo-Json -Depth 2)"
} catch { 
    Write-Host "Employee registration skipped (likely exists)." 
}

# 2. Register Manager
Write-Host "Registering Manager..."
$mgrBody = @{ name="Test Manager"; email="manager@test.com"; password="123456"; role="manager" }
try {
    $regMgr = Invoke-RestMethod -Uri "$baseUrl/auth/register" -Method Post -Body ($mgrBody | ConvertTo-Json) -Headers @{"Content-Type"="application/json"}
    Write-Host "Manager Registered: $($regMgr | ConvertTo-Json -Depth 2)"
} catch { 
    Write-Host "Manager registration skipped (likely exists)." 
}

# 3. Login Employee
Write-Host "Logging in Employee..."
$loginBody = @{ email="employee@test.com"; password="123456" }
try {
    $empAuth = Invoke-RestMethod -Uri "$baseUrl/auth/login" -Method Post -Body ($loginBody | ConvertTo-Json) -Headers @{"Content-Type"="application/json"}
    $empToken = $empAuth.token
    Write-Host "Employee Logged In. Token length: $($empToken.Length)"
} catch {
    Write-Error "Employee Login Failed: $($_.Exception.Message)"
    exit
}

# 4. Create Leave Requests
$headersEmp = @{ "Content-Type"="application/json"; "Authorization"="Bearer $empToken" }

Write-Host "Applying Leave 1 (Sick)..."
$leave1 = @{ leaveType="sickLeave"; startDate="2025-12-01"; endDate="2025-12-02"; totalDays=2; reason="Fever and rest" }
try {
    $res1 = Invoke-RestMethod -Uri "$baseUrl/employee/apply" -Method Post -Body ($leave1 | ConvertTo-Json) -Headers $headersEmp
    Write-Host "Leave 1 Applied: $($res1 | ConvertTo-Json -Depth 2)"
} catch { Write-Error "Leave 1 Failed: $($_.Exception.Message)" }

Write-Host "Applying Leave 2 (Casual)..."
$leave2 = @{ leaveType="casualLeave"; startDate="2025-12-05"; endDate="2025-12-05"; totalDays=1; reason="Personal work" }
try {
    $res2 = Invoke-RestMethod -Uri "$baseUrl/employee/apply" -Method Post -Body ($leave2 | ConvertTo-Json) -Headers $headersEmp
    Write-Host "Leave 2 Applied: $($res2 | ConvertTo-Json -Depth 2)"
} catch { Write-Error "Leave 2 Failed: $($_.Exception.Message)" }

Write-Host "Applying Leave 3 (Vacation)..."
$leave3 = @{ leaveType="vacation"; startDate="2025-12-10"; endDate="2025-12-12"; totalDays=3; reason="Family trip" }
try {
    $res3 = Invoke-RestMethod -Uri "$baseUrl/employee/apply" -Method Post -Body ($leave3 | ConvertTo-Json) -Headers $headersEmp
    Write-Host "Leave 3 Applied: $($res3 | ConvertTo-Json -Depth 2)"
} catch { Write-Error "Leave 3 Failed: $($_.Exception.Message)" }

# 5. Login Manager
Write-Host "Logging in Manager..."
$mgrLoginBody = @{ email="manager@test.com"; password="123456" }
try {
    $mgrAuth = Invoke-RestMethod -Uri "$baseUrl/auth/login" -Method Post -Body ($mgrLoginBody | ConvertTo-Json) -Headers @{"Content-Type"="application/json"}
    $mgrToken = $mgrAuth.token
    Write-Host "Manager Logged In. Token length: $($mgrToken.Length)"
} catch {
    Write-Error "Manager Login Failed: $($_.Exception.Message)"
    exit
}

# 6. Fetch Pending
$headersMgr = @{ "Content-Type"="application/json"; "Authorization"="Bearer $mgrToken" }
Write-Host "Fetching Pending Requests..."
$pending = Invoke-RestMethod -Uri "$baseUrl/manager/pending" -Method Get -Headers $headersMgr
Write-Host "Found $($pending.Count) pending requests."

# 7. Approve First
if ($pending.Count -ge 1) {
    $req1 = $pending[0]
    $id1 = $req1._id
    Write-Host "Approving Request ID: $id1 (Type: $($req1.leaveType))"
    try {
        $appRes = Invoke-RestMethod -Uri "$baseUrl/manager/$id1/approve" -Method Put -Headers $headersMgr
        Write-Host "Approved: $($appRes | ConvertTo-Json -Depth 2)"
    } catch { Write-Error "Approval Failed: $($_.Exception.Message)" }
}

# 8. Reject Second
if ($pending.Count -ge 2) {
    $req2 = $pending[1]
    $id2 = $req2._id
    Write-Host "Rejecting Request ID: $id2 (Type: $($req2.leaveType))"
    $rejectBody = @{ managerComment="Not feasible on those dates" }
    try {
        $rejRes = Invoke-RestMethod -Uri "$baseUrl/manager/$id2/reject" -Method Put -Body ($rejectBody | ConvertTo-Json) -Headers $headersMgr
        Write-Host "Rejected: $($rejRes | ConvertTo-Json -Depth 2)"
    } catch { Write-Error "Rejection Failed: $($_.Exception.Message)" }
}

Write-Host "Seeding Complete."
