Start-Sleep -s 3

$body = @{
    username = "cli_register_final_02"
    password = "Pass123!"
}

$json = $body | ConvertTo-Json
Write-Output "Request Body: $json"

$response = Invoke-RestMethod -Uri "http://localhost:5000/api/auth/register" `
  -Method Post `
  -ContentType "application/json" `
  -Body $json `
  -ErrorAction Stop

Write-Output "Registration Response:"
$response | ConvertTo-Json -Depth 5

$token = $response.token
Write-Output "Extracted Token: $token"

# Now test if token works with GET /api/students
Write-Output "Testing GET /api/students with token..."
$students = Invoke-RestMethod -Uri "http://localhost:5000/api/students" `
  -Method Get `
  -Headers @{ Authorization = "Bearer $token" } `
  -ErrorAction Stop

Write-Output "Students Response:"
$students | ConvertTo-Json -Depth 5
