# School Management API

A Node.js backend API that manages school data in a MySQL database and lists schools sorted by proximity.

## Tech Stack
Node.js, Express.js, MySQL

## Setup & Run

1. **Install dependencies:**  
   `npm install`

2. **Configure environment:**  
   Create a `.env` file in the root folder with:
   `PORT`, `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, `DB_PORT`.

3. **Initialize database tables:**  
   `node migrate.js`

4. **Start the server:**  
   `npm run dev`

---

## API Endpoints

### 1. Add School
- **POST** `/api/addSchool`
- **Body Example**: 
  ```json
  { "name": "Springfield", "address": "123 St", "latitude": 39.78, "longitude": -89.65 }
  ```

### 2. List Schools
- **GET** `/api/listSchools?latitude=39.78&longitude=-89.65`
- **Description**: Returns a list of schools sorted by distance from the provided coordinates.

---

## Testing
Import the `postman_collection.json` file into Postman to easily test these endpoints."# school-management-api" 
"# school-management-api" 
