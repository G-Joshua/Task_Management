#!/usr/bin/env python3
"""
API Testing Script for Task Management SaaS
Tests all endpoints to ensure the backend is working correctly
"""

import requests
import json
from datetime import datetime, timedelta

# Configuration
API_URL = "http://localhost:8000"
TIMEOUT = 5

# Colors for output
GREEN = "\033[92m"
RED = "\033[91m"
YELLOW = "\033[93m"
BLUE = "\033[94m"
RESET = "\033[0m"

# Test results
results = {"passed": 0, "failed": 0}

def print_test(name, passed, message=""):
    """Print test result"""
    status = f"{GREEN}✓ PASS{RESET}" if passed else f"{RED}✗ FAIL{RESET}"
    print(f"{status} | {name}")
    if message:
        print(f"   └─ {message}")
    if passed:
        results["passed"] += 1
    else:
        results["failed"] += 1

def test_root_endpoint():
    """Test GET / endpoint"""
    try:
        response = requests.get(f"{API_URL}/", timeout=TIMEOUT)
        passed = response.status_code == 200
        print_test("Root Endpoint", passed, f"Status: {response.status_code}")
        return passed
    except Exception as e:
        print_test("Root Endpoint", False, str(e))
        return False

def test_create_task():
    """Test POST /api/tasks endpoint"""
    try:
        task_data = {
            "title": "Test Task",
            "description": "This is a test task",
            "priority": "high"
        }
        response = requests.post(
            f"{API_URL}/api/tasks",
            json=task_data,
            timeout=TIMEOUT
        )
        passed = response.status_code == 200
        if passed:
            task = response.json()
            test_id = task.get("id")
            print_test("Create Task", passed, f"Created task ID: {test_id}")
            return test_id
        else:
            print_test("Create Task", False, f"Status: {response.status_code}")
            return None
    except Exception as e:
        print_test("Create Task", False, str(e))
        return None

def test_get_all_tasks():
    """Test GET /api/tasks endpoint"""
    try:
        response = requests.get(f"{API_URL}/api/tasks", timeout=TIMEOUT)
        passed = response.status_code == 200
        if passed:
            tasks = response.json()
            print_test("Get All Tasks", passed, f"Found {len(tasks)} tasks")
        else:
            print_test("Get All Tasks", False, f"Status: {response.status_code}")
        return passed
    except Exception as e:
        print_test("Get All Tasks", False, str(e))
        return False

def test_get_single_task(task_id):
    """Test GET /api/tasks/{id} endpoint"""
    if not task_id:
        print_test("Get Single Task", False, "No task ID provided")
        return False
    
    try:
        response = requests.get(f"{API_URL}/api/tasks/{task_id}", timeout=TIMEOUT)
        passed = response.status_code == 200
        if passed:
            task = response.json()
            print_test("Get Single Task", passed, f"Title: {task.get('title')}")
        else:
            print_test("Get Single Task", False, f"Status: {response.status_code}")
        return passed
    except Exception as e:
        print_test("Get Single Task", False, str(e))
        return False

def test_update_task(task_id):
    """Test PUT /api/tasks/{id} endpoint"""
    if not task_id:
        print_test("Update Task", False, "No task ID provided")
        return False
    
    try:
        update_data = {
            "title": "Updated Test Task",
            "status": "in_progress",
            "priority": "medium"
        }
        response = requests.put(
            f"{API_URL}/api/tasks/{task_id}",
            json=update_data,
            timeout=TIMEOUT
        )
        passed = response.status_code == 200
        if passed:
            task = response.json()
            print_test("Update Task", passed, f"New status: {task.get('status')}")
        else:
            print_test("Update Task", False, f"Status: {response.status_code}")
        return passed
    except Exception as e:
        print_test("Update Task", False, str(e))
        return False

def test_toggle_completed(task_id):
    """Test toggling task completion"""
    if not task_id:
        print_test("Toggle Completed", False, "No task ID provided")
        return False
    
    try:
        update_data = {"completed": True}
        response = requests.put(
            f"{API_URL}/api/tasks/{task_id}",
            json=update_data,
            timeout=TIMEOUT
        )
        passed = response.status_code == 200
        if passed:
            task = response.json()
            print_test("Toggle Completed", passed, f"Completed: {task.get('completed')}")
        else:
            print_test("Toggle Completed", False, f"Status: {response.status_code}")
        return passed
    except Exception as e:
        print_test("Toggle Completed", False, str(e))
        return False

def test_filter_tasks():
    """Test filtering tasks by status and priority"""
    try:
        response = requests.get(
            f"{API_URL}/api/tasks?status=in_progress&priority=medium",
            timeout=TIMEOUT
        )
        passed = response.status_code == 200
        if passed:
            tasks = response.json()
            print_test("Filter Tasks", passed, f"Found {len(tasks)} filtered tasks")
        else:
            print_test("Filter Tasks", False, f"Status: {response.status_code}")
        return passed
    except Exception as e:
        print_test("Filter Tasks", False, str(e))
        return False

def test_get_stats():
    """Test GET /api/stats endpoint"""
    try:
        response = requests.get(f"{API_URL}/api/stats", timeout=TIMEOUT)
        passed = response.status_code == 200
        if passed:
            stats = response.json()
            print_test(
                "Get Stats",
                passed,
                f"Total: {stats.get('total_tasks')}, "
                f"Completed: {stats.get('completed')}, "
                f"Completion Rate: {stats.get('completion_rate'):.1f}%"
            )
        else:
            print_test("Get Stats", False, f"Status: {response.status_code}")
        return passed
    except Exception as e:
        print_test("Get Stats", False, str(e))
        return False

def test_delete_task(task_id):
    """Test DELETE /api/tasks/{id} endpoint"""
    if not task_id:
        print_test("Delete Task", False, "No task ID provided")
        return False
    
    try:
        response = requests.delete(f"{API_URL}/api/tasks/{task_id}", timeout=TIMEOUT)
        passed = response.status_code == 200
        print_test("Delete Task", passed, f"Status: {response.status_code}")
        return passed
    except Exception as e:
        print_test("Delete Task", False, str(e))
        return False

def test_invalid_endpoints():
    """Test error handling"""
    try:
        # Non-existent task
        response = requests.get(f"{API_URL}/api/tasks/99999", timeout=TIMEOUT)
        passed = response.status_code == 404
        print_test("Error Handling (404)", passed, f"Status: {response.status_code}")
        return passed
    except Exception as e:
        print_test("Error Handling (404)", False, str(e))
        return False

def run_all_tests():
    """Run all API tests"""
    print(f"\n{BLUE}{'='*60}")
    print(f"Task Management SaaS - API Test Suite")
    print(f"{'='*60}{RESET}\n")
    
    # Check if API is running
    print(f"{YELLOW}Testing connection to {API_URL}...{RESET}")
    try:
        response = requests.get(f"{API_URL}/", timeout=TIMEOUT)
        print(f"{GREEN}✓ API is running!{RESET}\n")
    except Exception as e:
        print(f"{RED}✗ Cannot connect to API: {e}{RESET}")
        print(f"Make sure the backend is running: python main.py\n")
        return
    
    # Run tests
    print(f"{BLUE}Running Tests...{RESET}\n")
    
    test_root_endpoint()
    task_id = test_create_task()
    test_get_all_tasks()
    test_get_single_task(task_id)
    test_update_task(task_id)
    test_toggle_completed(task_id)
    test_filter_tasks()
    test_get_stats()
    test_invalid_endpoints()
    test_delete_task(task_id)
    
    # Print summary
    print(f"\n{BLUE}{'='*60}")
    print(f"Test Summary")
    print(f"{'='*60}{RESET}")
    print(f"{GREEN}Passed: {results['passed']}{RESET}")
    print(f"{RED}Failed: {results['failed']}{RESET}")
    print(f"Total: {results['passed'] + results['failed']}\n")
    
    if results['failed'] == 0:
        print(f"{GREEN}✓ All tests passed!{RESET}\n")
    else:
        print(f"{RED}✗ Some tests failed!{RESET}\n")

if __name__ == "__main__":
    run_all_tests()
