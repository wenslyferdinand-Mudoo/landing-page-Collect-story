"""Backend tests for Collect Story landing page API"""
import os
import uuid
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "https://media-collection-hub.preview.emergentagent.com").rstrip("/")
API = f"{BASE_URL}/api"


@pytest.fixture(scope="module")
def client():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# Health check
def test_root(client):
    r = client.get(f"{API}/")
    assert r.status_code == 200
    data = r.json()
    assert "message" in data
    assert "Collect Story" in data["message"]


# Legacy status endpoints
def test_status_post_get(client):
    name = f"TEST_{uuid.uuid4().hex[:6]}"
    r = client.post(f"{API}/status", json={"client_name": name})
    assert r.status_code == 200
    body = r.json()
    assert body["client_name"] == name
    assert "id" in body and "timestamp" in body

    r2 = client.get(f"{API}/status")
    assert r2.status_code == 200
    items = r2.json()
    assert isinstance(items, list)
    assert any(i["client_name"] == name for i in items)


# Beta signup - valid email
def test_beta_signup_valid(client):
    email = f"test_{uuid.uuid4().hex[:8]}@example.com"
    r = client.post(f"{API}/beta/signup", json={"email": email, "source": "test", "locale": "en"})
    assert r.status_code == 200
    data = r.json()
    assert data["email"] == email.lower()
    assert "id" in data
    assert "created_at" in data
    assert data["source"] == "test"
    assert data["locale"] == "en"


# Beta signup - idempotent on duplicate
def test_beta_signup_idempotent(client):
    email = f"dup_{uuid.uuid4().hex[:8]}@example.com"
    r1 = client.post(f"{API}/beta/signup", json={"email": email})
    assert r1.status_code == 200
    id1 = r1.json()["id"]

    # count before second call
    c_before = client.get(f"{API}/beta/count").json()["count"]

    r2 = client.post(f"{API}/beta/signup", json={"email": email})
    assert r2.status_code == 200
    id2 = r2.json()["id"]
    assert id1 == id2  # same record

    c_after = client.get(f"{API}/beta/count").json()["count"]
    assert c_before == c_after  # no new record


# Beta signup - invalid email
@pytest.mark.parametrize("bad_email", ["notanemail", "missing@domain", "@nolocal.com", "spaces in@mail.com", ""])
def test_beta_signup_invalid(client, bad_email):
    r = client.post(f"{API}/beta/signup", json={"email": bad_email})
    assert r.status_code == 400, f"Expected 400 for {bad_email!r}, got {r.status_code}"


# Beta count increments
def test_beta_count_increments(client):
    c0 = client.get(f"{API}/beta/count")
    assert c0.status_code == 200
    n0 = c0.json()["count"]
    assert isinstance(n0, int)

    email = f"inc_{uuid.uuid4().hex[:8]}@example.com"
    r = client.post(f"{API}/beta/signup", json={"email": email})
    assert r.status_code == 200

    n1 = client.get(f"{API}/beta/count").json()["count"]
    assert n1 == n0 + 1


# Case insensitivity / normalization
def test_beta_signup_email_normalization(client):
    base = f"Mixed_{uuid.uuid4().hex[:6]}@Example.COM"
    r1 = client.post(f"{API}/beta/signup", json={"email": base})
    assert r1.status_code == 200
    assert r1.json()["email"] == base.lower()

    r2 = client.post(f"{API}/beta/signup", json={"email": base.lower()})
    assert r2.status_code == 200
    assert r2.json()["id"] == r1.json()["id"]
