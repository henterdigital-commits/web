"""Backend API tests for Tamara Tours Los Cabos."""
import os
import pytest
import requests

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', 'https://tamara-tours-cabos.preview.emergentagent.com').rstrip('/')
API = f"{BASE_URL}/api"


@pytest.fixture
def client():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# Root endpoint
class TestRoot:
    def test_root_message(self, client):
        r = client.get(f"{API}/")
        assert r.status_code == 200
        data = r.json()
        assert "Tamara Tours" in data.get("message", "")


# Status endpoints (legacy)
class TestStatus:
    def test_create_status(self, client):
        r = client.post(f"{API}/status", json={"client_name": "TEST_client"})
        assert r.status_code == 200
        data = r.json()
        assert data["client_name"] == "TEST_client"
        assert "id" in data and "timestamp" in data

    def test_list_status(self, client):
        r = client.get(f"{API}/status")
        assert r.status_code == 200
        assert isinstance(r.json(), list)


# Contact endpoint - persistence & validation
class TestContact:
    def test_create_contact_and_persist(self, client):
        payload = {
            "name": "TEST_Tamara User",
            "email": "test_tamara@example.com",
            "phone": "+521234567890",
            "tour_interest": "Arco",
            "message": "Quiero reservar"
        }
        r = client.post(f"{API}/contact", json=payload)
        assert r.status_code == 200, r.text
        data = r.json()
        assert data["name"] == payload["name"]
        assert data["email"] == payload["email"]
        assert data["tour_interest"] == "Arco"
        assert "id" in data
        assert "created_at" in data
        assert "_id" not in data

        # GET to verify persistence
        r2 = client.get(f"{API}/contact")
        assert r2.status_code == 200
        items = r2.json()
        assert isinstance(items, list)
        found = [x for x in items if x.get("id") == data["id"]]
        assert len(found) == 1
        assert "_id" not in found[0]

    def test_invalid_email(self, client):
        r = client.post(f"{API}/contact", json={
            "name": "TEST_x",
            "email": "not-an-email",
            "message": "hola"
        })
        assert r.status_code == 422

    def test_missing_name(self, client):
        r = client.post(f"{API}/contact", json={
            "email": "valid@example.com",
            "message": "hola"
        })
        assert r.status_code == 422

    def test_missing_message(self, client):
        r = client.post(f"{API}/contact", json={
            "name": "TEST_x",
            "email": "valid@example.com"
        })
        assert r.status_code == 422

    def test_minimal_required_only(self, client):
        r = client.post(f"{API}/contact", json={
            "name": "TEST_min",
            "email": "min@example.com",
            "message": "Minimal payload"
        })
        assert r.status_code == 200
        data = r.json()
        assert data["phone"] is None
        assert data["tour_interest"] is None
