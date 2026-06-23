# User Management Dashboard

## Overview

A React-based User Management Dashboard that allows users to view, search, sort, filter, add, edit, and delete user records using the JSONPlaceholder API.

The application demonstrates CRUD operations, client-side validation, pagination, filtering, responsive design, and API integration.

---

## Features

### User Management

* View users from JSONPlaceholder API
* Add new users
* Edit existing users
* Delete users

### Search & Filter

* Search users by name or email
* Filter users by:

  * First Name
  * Last Name
  * Email
  * Department

### Sorting

* Sort by Name
* Sort by Email
* Ascending and Descending order

### Pagination

* 10 records per page
* 25 records per page
* 50 records per page
* 100 records per page

### Validation & Error Handling

* Required field validation
* Email format validation
* API error handling
* Loading states

### UI

* Responsive design
* Filter popup/modal
* User-friendly interface

---

## Tech Stack

* React
* React Router DOM
* Axios
* CSS

---

## Project Structure

src/

components/

* UserTable.jsx

pages/

* Dashboard.jsx
* AddUser.jsx
* EditUser.jsx

services/

* api.js

styles/

* dashboard.css

---

## Installation

Clone the repository:

git clone <repository-url>

Navigate to project folder:

cd user-management-dashboard

Install dependencies:

npm install

Run the development server:

npm run dev

---

## API Used

JSONPlaceholder

Endpoint:

https://jsonplaceholder.typicode.com/users

---

## Assumptions

JSONPlaceholder provides only 10 users and does not include separate first name, last name, or department fields.

To satisfy assignment requirements:

* User names were split into First Name and Last Name.
* Departments were generated locally for demonstration.
* User data was replicated locally to demonstrate pagination, filtering, and sorting on larger datasets.

---

## Challenges Faced

1. JSONPlaceholder only provides 10 user records.
2. The API does not include department information.
3. Added users are not permanently stored because JSONPlaceholder simulates successful POST requests.
4. Updated and deleted users are not persisted on the server because JSONPlaceholder is a mock API.
5. Managing search, filter, sort, and pagination together required careful state management.

---

## Future Improvements

* Backend integration with a real database
* Authentication and authorization
* Dark mode support
* Advanced filtering options
* Export users to CSV
* Global state management using Redux or Context API
* Unit and integration testing

---

## Author

Mratyunjay Mishra
