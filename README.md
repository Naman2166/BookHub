# BookHub – Full Stack Book Store Management System

College project: React (Vite) frontend, Spring Boot backend, MySQL, Cohere AI summarization.

---

## Folder structure

```
BookHub/
├── frontend/                 # React + Vite
│   ├── src/
│   │   ├── api/
│   │   │   └── bookApi.js    # Axios API calls
│   │   ├── components/
│   │   │   └── Navbar.jsx
│   │   ├── pages/
│   │   │   ├── BookList.jsx
│   │   │   ├── AddBookForm.jsx
│   │   │   ├── EditBookForm.jsx
│   │   │   └── AISummarizer.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── backend/                  # Spring Boot
│   ├── src/main/java/com/bookstore/
│   │   ├── BookStoreApplication.java
│   │   ├── config/
│   │   │   └── WebConfig.java
│   │   ├── controller/
│   │   │   ├── BookController.java
│   │   │   └── AIController.java
│   │   ├── service/
│   │   │   ├── BookService.java
│   │   │   └── AIService.java
│   │   ├── repository/
│   │   │   └── BookRepository.java
│   │   ├── model/
│   │   │   └── Book.java
│   │   └── ai/
│   │       ├── SummarizeRequest.java
│   │       ├── SummarizeResponse.java
│   │       ├── CohereSummarizeRequest.java
│   │       └── CohereSummarizeResponse.java
│   ├── src/main/resources/
│   │   └── application.properties
│   └── pom.xml
├── database/
│   └── schema.sql
└── README.md
```

---

## Prerequisites

- **Java 17+**
- **Node.js 18+** and npm
- **MySQL 8** (running locally)
- **Cohere API key** (free at [cohere.com](https://cohere.com))

---

## Database setup

1. Start MySQL.
2. Run the schema (optional; JPA can create tables with `ddl-auto=update`):

```bash
mysql -u root -p < database/schema.sql
```

Or in MySQL client:

```sql
CREATE DATABASE IF NOT EXISTS bookstore_db;
USE bookstore_db;
-- Then run the CREATE TABLE from schema.sql
```

3. In `backend/src/main/resources/application.properties`, set your MySQL user and password:

```properties
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

---

## Backend (Spring Boot)

1. Add your Cohere API key in `backend/.env`:

```env
COHERE_API_KEY=PASTE_YOUR_KEY_HERE
```

Then run backend. (`application.properties` reads it using `cohere.api.key=${COHERE_API_KEY:}`.)

2. From project root:

```bash
cd backend
mvn spring-boot:run
```

Backend runs at **http://localhost:8080**.

---

## Frontend (React + Vite)

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at **http://localhost:5173**. Open this in the browser.

---

## Example API requests

Base URL: `http://localhost:8080/api`

### Books

**Get all books**

```http
GET /api/books
```

**Get one book**

```http
GET /api/books/1
```

**Add book**

```http
POST /api/books
Content-Type: application/json

{
  "title": "Clean Code",
  "author": "Robert Martin",
  "category": "Programming",
  "price": 39.99,
  "rating": 4.5,
  "description": "A handbook of agile software craftsmanship."
}
```

**Update book**

```http
PUT /api/books/1
Content-Type: application/json

{
  "title": "Clean Code",
  "author": "Robert C. Martin",
  "category": "Programming",
  "price": 42.00,
  "rating": 4.6,
  "description": "Updated description."
}
```

**Delete book**

```http
DELETE /api/books/1
```

**Search books**

```http
GET /api/books/search?keyword=clean
```

### AI summarization

**Summarize text**

```http
POST /api/ai/summarize
Content-Type: application/json

{
  "text": "Long book description or any text you want to summarize..."
}
```

**Response**

```json
{
  "summary": "Short AI-generated summary."
}
```

### Authentication (basic)

These are simple endpoints for a college project (no JWT yet).

**Sign up**

```http
POST /api/auth/signup
Content-Type: application/json

{
  "username": "sapan",
  "password": "12345"
}
```

**Login**

```http
POST /api/auth/login
Content-Type: application/json

{
  "username": "sapan",
  "password": "12345"
}
```

**Login response**

```json
{
  "id": 1,
  "username": "sapan"
}
```

---

## Cohere API note

The app uses Cohere’s **Chat v2** endpoint. In this project we call `production.api.cohere.com` because some networks block `.ai` domains.

---

## Quick test order

1. Start MySQL and create `bookstore_db` (and table if not using JPA to create it).
2. Put your Cohere key in `backend/.env` (COHERE_API_KEY=...).
3. Run backend: `cd backend && mvn spring-boot:run`.
4. Run frontend: `cd frontend && npm install && npm run dev`.
5. Open http://localhost:5173 → Sign up → Login → Books/Add Book/AI Summarizer.
