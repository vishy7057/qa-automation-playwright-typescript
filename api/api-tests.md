# API Test Documentation — QA-GoodLeap-Test

## Tools & Frameworks

| Tool | Purpose |
|---|---|
| Playwright `@playwright/test` | Test runner and HTTP request client |
| TypeScript | Language |
| `utils/petFactory.ts` | Test data factory (timestamp-based IDs) |

---

## How to run

```bash
# API tests only
npx playwright test api/ --project=api

# All tests (UI + API)
npx playwright test

# With HTML report
npx playwright test api/ --reporter=html && npx playwright show-report
```

---

## Coverage

### Endpoints tested

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/pet` | Create a new pet |
| `GET` | `/pet/{petId}` | Find pet by ID |
| `GET` | `/pet/findByStatus` | Find pets by status |
| `PUT` | `/pet` | Update an existing pet (full update) |
| `POST` | `/pet/{petId}` | Update a pet via form data (partial update) |
| `DELETE` | `/pet/{petId}` | Delete a pet |

---

### Test cases

#### POST /pet — create (api/pet.create.spec.ts)

| ID | Scenario | Expected |
|---|---|---|
| TC-API-01 | Valid payload with status "available" | 200, correct id + name returned |
| TC-API-02 | Custom category and tags | 200, category.name + tags[0].name match |
| TC-API-03 | Status "pending" | 200, status = "pending" |
| TC-API-04 | Status "sold" | 200, status = "sold" |

#### GET /pet — read (api/pet.read.spec.ts)

| ID | Scenario | Expected |
|---|---|---|
| TC-API-05 | GET by known ID | 200, correct pet returned |
| TC-API-06 | GET with non-existent ID | 404 |
| TC-API-07 | findByStatus=available | 200, all results have status "available" |
| TC-API-08 | findByStatus=pending | 200, array returned |
| TC-API-09 | findByStatus with invalid value | No 5xx error |

#### PUT /pet — update (api/pet.update.spec.ts)

| ID | Scenario | Expected |
|---|---|---|
| TC-API-10 | Update name via PUT | 200, name updated in response |
| TC-API-11 | Update status to "sold" via PUT | 200, status = "sold" |
| TC-API-12 | GET after PUT reflects new fields | 200, GET returns updated name + status |
| TC-API-13 | Update name via form POST /pet/{id} | 200 |

#### DELETE /pet — delete (api/pet.delete.spec.ts)

| ID | Scenario | Expected |
|---|---|---|
| TC-API-14 | DELETE existing pet | 200 |
| TC-API-15 | GET after DELETE | 404 |
| TC-API-16 | DELETE non-existent pet | 404 |

---

## Design decisions

- **Timestamp-based IDs**: The Petstore is a shared public API. Using `Date.now()` as the pet ID minimises conflicts with other test runs.
- **CRUD lifecycle coverage**: Tests are structured to follow Create → Read → Update → Delete, which reflects real-world usage and catches state-related bugs.
- **No exhaustive edge-case coverage**: Per the task brief, the goal is to demonstrate testing approach and decision-making. Invalid-input edge cases (e.g. missing required fields) are noted as out-of-scope because the Petstore's validation is inconsistent and would produce flaky results.
- **Separation of concerns**: Each CRUD operation has its own spec file for readability and independent re-running.
