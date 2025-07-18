# Tests for math endpoints

from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_power():
    response = client.get("/api/v1/power?base=2&exponent=3")
    assert response.status_code == 200
    assert response.json()["result"] == 8

    # Omit 'exponent' parameter, should return 422 or 400
    response = client.get("/api/v1/power?base=2")
    assert response.status_code == 422 or response.status_code == 400
    # TODO: Optionally, check for error message in response
    # assert "error" in response.json() or "detail" in response.json()

    # Test for missing 'base' parameter
    response = client.get("/api/v1/power?exponent=3")
    assert response.status_code == 422 or response.status_code == 400


def test_fibonacci():
    # Test for n=7 (positive number)
    response = client.get("/api/v1/fibonacci?n=7")
    assert response.status_code == 200
    assert response.json()["result"] == 13

    # Test for n=0 (edge case)
    response = client.get("/api/v1/fibonacci?n=0")
    assert response.status_code == 200
    assert response.json()["result"] == 0

    # Test for another positive number n=5
    response = client.get("/api/v1/fibonacci?n=5")
    assert response.status_code == 200
    assert response.json()["result"] == 5

    # Test for negative number n=-7 (mirror of n=7)
    response = client.get("/api/v1/fibonacci?n=-7")
    assert response.status_code == 200
    assert response.json()["result"] == -13

    # Test for negative number n=-5 (mirror of n=5)
    response = client.get("/api/v1/fibonacci?n=-5")
    assert response.status_code == 200
    assert response.json()["result"] == 5

    # Test for including additional parameter h=1
    response = client.get("/api/v1/fibonacci?n=-5&h=1")
    assert response.status_code == 200
    assert response.json()["result"] == 5

    # Test for non-numeric input n=hhh
    response = client.get("/api/v1/fibonacci?n=hhh")
    assert response.status_code == 422 or response.status_code == 400
    # TODO: Optionally, check for error message in response
    # assert "error" in response.json() or "detail" in response.json()

    # Test n not included
    response = client.get("/api/v1/fibonacci")
    assert response.status_code == 422 or response.status_code == 400
