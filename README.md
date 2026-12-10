# Campus Lost & Found Board

A small MERN app where students can post things they've lost or found on campus, search through the posts, and mark items as returned.

I built it for the Frigga Cloud Software Developer Intern assessment.

## Why I built this

Lost items on campus usually end up in random group chats, where they get buried within a day. I wanted one simple place where someone can post "found a black wallet near the library" and the owner can search for it and get in touch.

## What it does

- Post a lost or found item with a title, description, location and contact info
- Search by keyword (it looks through title, description and location)
- Filter by type (lost or found) and by status (open or returned)
- Mark an item as returned once it's back with its owner
- Delete a post, with a confirmation step so you don't remove one by accident
- Validation on both the form and the API, with clear error messages
- Loading, empty and error states, so the page never just goes blank

## Built with

- **MongoDB Atlas** and Mongoose for storing the data
- **Express.js** and **Node.js** for the API
- **React** (Vite) and axios for the frontend
- **Jest** and **Supertest** for automated API tests

## How it's organised

```
campus-lost-and-found/
├── server/
│   ├── models/        the Item schema and its validation rules
│   ├── controllers/   what happens for each request
│   ├── routes/        which URL triggers which controller
│   ├── tests/         automated API tests
│   ├── app.js         the Express app
│   └── server.js      connects to MongoDB and starts the server
└── client/
    └── src/
        ├── api/         axios calls to the backend
        └── components/  ItemList, ItemCard, SearchFilterBar, ItemForm
```

The React app talks to the Express API, and the API reads and writes to MongoDB Atlas.

| Method | Endpoint | What it does |
|--------|----------|--------------|
| POST | `/api/items` | Create an item |
| GET | `/api/items?type=&status=&search=` | List items, with optional filters |
| PUT | `/api/items/:id` | Update an item (for example, mark it returned) |
| DELETE | `/api/items/:id` | Delete an item |

The API returns a bad id as a 400 and a missing item as a 404, always with a JSON message.

## Screenshots

![Landing page](screenshots/landing.png)
![Item listings](screenshots/listings.png)
![Add item form](screenshots/form.png)

## Running it on your machine

You'll need Node.js 22 or newer and a free MongoDB Atlas cluster.

```bash
git clone https://github.com/dakshhh1811/campus-lost-and-found.git
cd campus-lost-and-found

cd server
npm install
copy .env.example .env      # on Mac/Linux use: cp .env.example .env
```

Open the new `.env` file and fill in your own values:

```
MONGO_URI=your-mongodb-atlas-connection-string
TEST_MONGO_URI=your-test-database-connection-string-ending-in-_test
PORT=5000
```

Then install the client:

```bash
cd ../client
npm install
```

To start everything, use two terminals:

```bash
# terminal 1
cd server
npm run dev        # runs on http://localhost:5000

# terminal 2
cd client
npm run dev        # runs on http://localhost:5173
```

## Running the tests

```bash
cd server
npm test
```

The tests run against a separate database set in `TEST_MONGO_URI`. They refuse to run unless the database name ends in `_test`, so they can never touch real posts.

## How I used Code0

I used the Code0 VS Code extension (it runs on top of GitHub Copilot CLI) as my coding assistant for the backend, the frontend and the tests.

I followed the same routine every time: describe what I wanted, read what it wrote, ask it to explain the code line by line, and then test it myself. That last step mattered, because Code0's own checks were often limited to syntax, linting or an in-memory setup, so I couldn't take "it passed" at face value.

### 1. Server setup and database connection

**What I asked:** an Express server in `server.js` that connects to MongoDB with Mongoose, reads the connection string from `.env`, and has a simple test route.

**How it helped:** it wrote the file and explained every line. I liked that it only starts listening after the database connects, and stops with a clear error if the connection string is missing.

**What I checked myself:** I ran the server, saw "Connected to MongoDB" in the terminal, and opened `localhost:5000` to see the test message. Code0 had only checked the syntax.

**Outcome:** a working server, with my secrets kept out of GitHub through `.env` and `.gitignore`.

### 2. Item model and validation

**What I asked:** a Mongoose schema with required fields, `type` limited to lost or found, `status` limited to open or returned, trimmed strings and automatic timestamps.

**How it helped:** it produced `models/Item.js` with friendly validation messages.

**What I checked myself:** I sent a valid post and got `success: true`. Then I sent `type: "banana"` with no title and got a 400 that listed every problem. I also found the saved item in MongoDB Atlas.

**Outcome:** bad data gets rejected before it ever reaches the database.

### 3. Update, delete and search endpoints

**What I asked:** PUT and DELETE by id (400 for a bad id, 404 for a missing item), plus `type`, `status` and `search` filters on the list endpoint.

**How it helped:** it wrote the controller and route logic, including a case-insensitive search across title, description and location.

**What I checked myself:** I called the API from PowerShell with a fake id and got a 400 "Invalid item id". I also checked the behaviour through the React app and in Atlas.

**Outcome:** a complete REST API with consistent JSON responses.

### 4. React form, mark-as-returned and delete

**What I asked:** an item form with client-side validation that also shows errors from the API, a "Mark as returned" button, and delete with a confirmation step.

**How it helped:** it built the components and the axios calls. Its own browser test didn't finish, so only lint and the production build had passed.

**What I checked myself:** I tried every action in the browser. An empty form shows messages, a new post appears in the list, marking returned changes its status, and delete removes it. I confirmed the changes in Atlas.

**Outcome:** the full create, read, update and delete workflow works from the UI.

### 5. Automated tests, and a setup that broke

**What I asked:** Jest and Supertest tests for every endpoint, using a separate database, with `app.js` split out from `server.js`.

**How it helped:** it wrote the 11 API tests and later added safety checks around the test database.

**What went wrong:** the first version used an in-memory MongoDB. Its download timed out, and once it did download, it rejected my driver's connection. I worked out from the error messages that this was a setup problem and not a bug in my app, then asked Code0 to switch to a separate Atlas test database.

**What I checked myself:** `npm test` now passes all 14 tests, including guards that stop the tests from running unless the database name ends in `_test`. I also confirmed my real posts stayed in their own database.

**Outcome:** repeatable tests that can't touch real data.

### What I took away

Code0 was fastest for boilerplate like the schema, routes and components, and it was great at explaining code I didn't recognise. But it sometimes reported a check as passed when it had only covered syntax or a mock setup, so I ran every workflow myself. Having the tests fail on my machine also taught me a lot about why tests need their own isolated database.

## Known limitations

- There's no login, so anyone can edit or delete any post
- Contact details are shown publicly
- There's no image upload and no pagination
- The tests need a separate Atlas test database
- The first version of the in-memory test setup didn't work on my machine, which is why the tests use Atlas