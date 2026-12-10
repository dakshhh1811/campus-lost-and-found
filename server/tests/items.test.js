const path = require("node:path");
require("dotenv").config({ path: path.resolve(__dirname, "../.env"), quiet: true });

const mongoose = require("mongoose");
const request = require("supertest");
const app = require("../app");
const Item = require("../models/Item");
const getTestMongoUri = require("./testDatabaseConfig");

const validItem = {
  title: "Blue backpack",
  description: "Small notebook inside",
  type: "lost",
  location: "Science building",
  contact: "student@example.edu",
};

beforeAll(async () => {
  await mongoose.connect(getTestMongoUri(), { serverSelectionTimeoutMS: 10000 });
});

beforeEach(async () => {
  await Item.deleteMany({});
});

afterAll(async () => {
  if (mongoose.connection.readyState !== 0) {
    try {
      if (mongoose.connection.readyState === 1) {
        await mongoose.connection.dropDatabase();
      }
    } finally {
      await mongoose.disconnect();
    }
  }
});

describe("item API", () => {
  test("creates an item and returns 201", async () => {
    const response = await request(app).post("/api/items").send(validItem);

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.data.title).toBe(validItem.title);
    expect(response.body.data.status).toBe("open");
  });

  test("rejects invalid item data with 400", async () => {
    const response = await request(app).post("/api/items").send({
      ...validItem,
      title: "",
      type: "missing",
    });

    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
    expect(response.body.errors.length).toBeGreaterThan(0);
  });

  test("lists all items", async () => {
    await Item.create([
      validItem,
      { ...validItem, title: "Silver keys", type: "found" },
    ]);

    const response = await request(app).get("/api/items");

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data).toHaveLength(2);
  });

  test("filters items by type and status", async () => {
    await Item.create([
      { ...validItem, title: "Lost wallet", type: "lost", status: "open" },
      { ...validItem, title: "Found keys", type: "found", status: "returned" },
      { ...validItem, title: "Open keys", type: "found", status: "open" },
    ]);

    const response = await request(app).get("/api/items?type=found&status=returned");

    expect(response.status).toBe(200);
    expect(response.body.data).toHaveLength(1);
    expect(response.body.data[0].title).toBe("Found keys");
  });

  test("searches title, description, and location without case sensitivity", async () => {
    await Item.create([
      { ...validItem, title: "Blue wallet", description: "Leather", location: "Gym" },
      { ...validItem, title: "Silver keys", description: "BLUE tag", location: "Office" },
      { ...validItem, title: "Red bottle", description: "Steel", location: "Blue hall" },
      { ...validItem, title: "Black cap", description: "Cotton", location: "Field" },
    ]);

    const response = await request(app).get("/api/items?search=bLuE");

    expect(response.status).toBe(200);
    expect(response.body.data).toHaveLength(3);
  });

  test("updates an item and returns the updated document", async () => {
    const item = await Item.create(validItem);
    const response = await request(app)
      .put(`/api/items/${item.id}`)
      .send({ status: "returned" });

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data.status).toBe("returned");
  });

  test("deletes an item", async () => {
    const item = await Item.create(validItem);
    const response = await request(app).delete(`/api/items/${item.id}`);

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(await Item.findById(item.id)).toBeNull();
  });

  test.each(["put", "delete"])("returns 400 for an invalid id on %s", async (method) => {
    const response = method === "put"
      ? await request(app).put("/api/items/not-an-object-id").send({ status: "returned" })
      : await request(app).delete("/api/items/not-an-object-id");

    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
  });

  test.each(["put", "delete"])("returns 404 for a missing item on %s", async (method) => {
    const missingId = new mongoose.Types.ObjectId().toString();
    const response = method === "put"
      ? await request(app).put(`/api/items/${missingId}`).send({ status: "returned" })
      : await request(app).delete(`/api/items/${missingId}`);

    expect(response.status).toBe(404);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toBe("Item not found.");
  });
});