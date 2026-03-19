import requests
import json

try:
    res = requests.post(
        "http://localhost:8000/api/v1/auth/register", 
        json={"email":"test2@clinic.com","password":"123","role":"admin"}
    )
    print("Status:", res.status_code)
    print("Response:", res.text)
except Exception as e:
    print("Error:", e)
