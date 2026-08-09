import requests
import os

BASE_URL = "http://127.0.0.1:8000"

def test_full_workflow():
    print("--- 1. Testing Registration ---")
    reg_payload = {
        "full_name": "Test User SaaS",
        "email": "testuser_saas@example.com",
        "password": "Password123!"
    }
    res = requests.post(f"{BASE_URL}/auth/register", json=reg_payload)
    if res.status_code != 200 and "already registered" in res.text:
        print("User already registered, proceeding to login...")
    else:
        assert res.status_code == 200, f"Registration failed: {res.text}"
        print("Registration OK:", res.json()["user"]["email"])

    print("\n--- 2. Testing Login ---")
    login_payload = {
        "email": "testuser_saas@example.com",
        "password": "Password123!"
    }
    res = requests.post(f"{BASE_URL}/auth/login", json=login_payload)
    assert res.status_code == 200, f"Login failed: {res.text}"
    token = res.json()["access_token"]
    headers = {"Authorization": f"Bearer {token}"}
    print("Login OK. Token acquired.")

    print("\n--- 3. Testing Get Profile ---")
    res = requests.get(f"{BASE_URL}/auth/me", headers=headers)
    assert res.status_code == 200, f"Get profile failed: {res.text}"
    print("Profile OK:", res.json()["full_name"])

    print("\n--- 4. Testing Update Profile ---")
    res = requests.put(f"{BASE_URL}/auth/profile", json={"full_name": "Test User SaaS Updated"}, headers=headers)
    assert res.status_code == 200, f"Update profile failed: {res.text}"
    print("Update Profile OK:", res.json()["full_name"])

    print("\n--- 5. Testing Contract Upload ---")
    test_pdf_path = "test_contract.pdf"
    with open(test_pdf_path, "wb") as f:
        f.write(b"%PDF-1.4\n1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R >>\nendobj\n4 0 obj\n<< /Length 120 >>\nstream\nBT\n/F1 12 Tf\n100 700 Td\n(This Non-Disclosure Agreement and Employment Contract includes confidential clause and indemnification clause.) Tj\nET\nendstream\nendobj\nxref\n0 5\n0000000000 65535 f \n0000000009 00000 n \n0000000058 00000 n \n0000000115 00000 n \n0000000216 00000 n \ntrailer\n<< /Size 5 /Root 1 0 R >>\nstartxref\n386\n%%EOF\n")

    with open(test_pdf_path, "rb") as f:
        files = {"file": ("SOFTWARE_DEVELOPMENT_AGREEMENT.pdf", f, "application/pdf")}
        res = requests.post(f"{BASE_URL}/contracts/upload", headers=headers, files=files)

    if os.path.exists(test_pdf_path):
        os.remove(test_pdf_path)

    assert res.status_code == 200, f"Upload contract failed: {res.text}"
    upload_res = res.json()
    contract_id = upload_res["contract"]["id"]
    print(f"Contract Upload OK! Contract ID: {contract_id}")

    print("\n--- 6. Testing AI Analysis ---")
    res = requests.post(f"{BASE_URL}/ai/analyze/{contract_id}", headers=headers)
    assert res.status_code == 200, f"AI Analysis failed: {res.text}"
    analysis_res = res.json()["analysis"]
    print("AI Analysis Completed OK!")
    print("Contract Type:", res.json().get("analysis", {}).get("risk_level"))
    print("Summary:", analysis_res.get("summary")[:80] + "...")

    print("\n--- 7. Testing Get Contract Details ---")
    res = requests.get(f"{BASE_URL}/contracts/{contract_id}", headers=headers)
    assert res.status_code == 200, f"Get contract details failed: {res.text}"
    c_details = res.json()["contract"]
    assert c_details["analysis"] is not None, "Analysis should be attached"
    print("Get Contract Details OK! File:", c_details["file_name"])

    print("\n--- 8. Testing List Contracts ---")
    res = requests.get(f"{BASE_URL}/contracts", headers=headers)
    assert res.status_code == 200, f"List contracts failed: {res.text}"
    contracts_list = res.json()["contracts"]
    print(f"List Contracts OK! Total contracts: {len(contracts_list)}")

    print("\n--- 9. Testing Delete Contract ---")
    res = requests.delete(f"{BASE_URL}/contracts/{contract_id}", headers=headers)
    assert res.status_code == 200, f"Delete contract failed: {res.text}"
    print("Delete Contract OK!")

    print("\n==========================================")
    print("SUCCESS: ALL E2E BACKEND & API TESTS PASSED!")
    print("==========================================")

if __name__ == "__main__":
    test_full_workflow()
