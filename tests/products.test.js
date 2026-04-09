// tests/products.test.js

const request = require("supertest");
const app = require("../server/app");

describe("GET /foods", () => {
  test("should return all foods with status 200", async () => {
    const response = await request(app).get("/foods");

    expect(response.statusCode).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body.length).toBe(5);
  });
});

describe("404 handling", () => {
  test("should return 404 for unknown route", async () => {
    const response = await request(app).get("/not-a-real-route");

    expect(response.statusCode).toBe(404);
    expect(response.body).toHaveProperty("error");
  });
});