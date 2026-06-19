# Users Management API Documentation

Welcome to the internal API documentation for the Users Management service. This API handles basic CRUD (Create, Read, Update, Delete) operations for managing user profiles. All data is persisted locally inside a JSON dataset file (`userData.json`).

---

## Base Data Model: User Object

Every user entity interacting with or returned by this API adheres to the following structure:

| Field Name | Type      | Description                                                                   |
| :--------- | :-------- | :---------------------------------------------------------------------------- |
| `id`       | `number`  | A unique numeric identifier (automatically incremented upon creation).        |
| `name`     | `string`  | The full name of the user.                                                    |
| `email`    | `string`  | The unique email address (case-insensitive checks are enforced).              |
| `role`     | `string`  | The access role assigned to the user (e.g., `'Admin'`, `'Editor'`, `'User'`). |
| `isActive` | `boolean` | Account status. Defaults to `true` when a user is first created.              |

---

## Global Users Endpoint (`/api/Users`)

This route handles actions targeting the entire user collection, such as fetching all user records or registering a new profile.

### 1. Fetch All Users

- **Method:** `GET`
- **Description:** Reads and returns the entire collection of users stored in the database.
- **Headers Required:** None

#### Success Response

- **Code:** `200 OK`
- **Payload (Array of Objects):**

```json
[
  {
    "id": 1,
    "name": "Jane Doe",
    "email": "jane.doe@example.com",
    "role": "Admin",
    "isActive": true
  },
  {
    "id": 2,
    "name": "Alex Smith",
    "email": "alex.smith@example.com",
    "role": "User",
    "isActive": false
  }
]
```
