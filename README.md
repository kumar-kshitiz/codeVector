# High-Performance Pagination Dashboard

A full-stack application built to demonstrate fast, reliable, and consistent pagination over a large dataset (~200,000 rows). 

**🌍 Live Demo:** [https://codevector.kshitizkumar.in/](https://codevector.kshitizkumar.in/)

This project solves the common pitfalls of traditional offset-based pagination by implementing **Keyset (Cursor-Based) Pagination**. It guarantees $O(1)$ constant query times regardless of page depth and ensures no duplicate or skipped items when new data is inserted concurrently.

---

## 🚀 Getting Started

Follow these steps to set up and run the project locally.

### 1. Environment Setup
First, create your environment variables file.
1. Create a new file named `.env` in the root directory.
2. Copy the variable names present in the `.env.example` file.
3. Paste them into your new `.env` file and fill them with your original connection values (e.g., your Neon `DATABASE_URL`).

### 2. Seed the Database
To thoroughly test the pagination performance, populate your database with 200,000 mock product rows.
Run the following command:
```bash
npm run seed
```
*(This command executes the seeding script located in the `/scripts` directory, which builds the necessary tables and inserts the mock data).*

### 3. Start the Server
Once the data is seeded, start the backend server and serve the frontend UI:
```bash
npm run start
```
The application will be accessible via `http://localhost:<PORT>` (depending on your environment port configuration).

---

## 📁 Project Structure

Here is a brief overview of where everything is located within the project:

- **`/database/`**: Contains raw SQL files used for table creation and initial bulk data seeding logic.
- **`/public/`**: Contains the frontend static assets.
  - `index.html`: The modern, light-themed structural layout.
  - `styles.css`: CSS variables and styling for layout, cards, and pagination controls.
  - `app.js`: Frontend logic for fetching products, rendering cards, handling filters, and maintaining pagination state.
- **`/scripts/`**: Holds utility scripts, most notably `seed.js`, which connects to the database and executes the seeding operations.
- **`/src/`**: The core backend application logic (Express.js).
  - **`/src/db/`**: Handles database connection pooling and configuration using Neon serverless.
  - **`/src/modules/products/`**: Contains the route definitions (`.routes.js`), request handlers (`.controller.js`), and database queries (`.model.js`) specifically for the product feature.
- **`.env.example`**: A template file illustrating required environment variables.
- **`package.json`**: Project metadata, dependencies, and execution scripts.

---

## ⚙️ How It Works (Workflows)

### Seeding Workflow
When you run `npm run seed`, the application runs the `seed.js` utility in the `/scripts` folder. This script reads the SQL commands from the `/database` directory, sequentially executing the table creation command (`create_product.sql`) followed by the bulk insert command (`seed.sql`). This populates the database with roughly 200k rows, simulating a heavy, real-world data environment necessary to test pagination performance properly.

### Pagination Workflow
The core technical challenge of this application is maintaining fast queries on massive datasets while ensuring data consistency during concurrent updates.

1. **Backend Implementation (Keyset Pagination):**
   Instead of using the traditional, slow `OFFSET` SQL command (which forces the database to scan and discard rows), the backend employs **Cursor-Based (Keyset) Pagination**. 
   - The API fetches data using an anchor: `WHERE (created_at, id) < (cursorCreatedAt, cursorId)`. 
   - A composite database index on `(category, created_at DESC, id DESC)` guarantees that PostgreSQL can immediately jump to the exact anchor point and fetch the next items in constant $O(1)$ time.
   - This approach makes fetching Page 10,000 just as fast as Page 1. Furthermore, if new products are added dynamically, the anchor point remains rigid, meaning the user won't experience shifting duplicates or skipped rows.

2. **Frontend Experience (Page-Oriented):**
   Although cursor-based pagination is usually associated with "Load More" infinite-scrolling feeds, the frontend seamlessly abstracts it to provide a traditional "Next / Prev" page-oriented experience.
   - `public/app.js` maintains an internal `cursorHistory` array. 
   - When users click "Next", the application uses the returned `nextCursor` to fetch the next batch and saves the cursor in the history array.
   - When users click "Prev", the application pulls the previous cursor from the history array, allowing precise backward navigation without ever needing a heavy SQL `OFFSET` calculation.
