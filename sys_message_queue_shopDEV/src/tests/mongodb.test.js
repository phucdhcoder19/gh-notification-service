"use strict";
const mongoose = require("mongoose");
const connectString = "mongodb://localhost:27017/shopDEV";

const TestSchema = new mongoose.Schema({
  name: String,
});
const TestModel = mongoose.model("Test", TestSchema);

describe("MongoDB Connection Test", () => {
  let connection;
  beforeAll(async () => {
    connection = await mongoose.connect(connectString);
  });
  //close connection after all tests
  afterAll(async () => {
    await connection.disconnect();
  });

  it("Should connect to MongoDB and perform a simple operation", async () => {
    expect(mongoose.connection.readyState).toBe(1);
  });

  it("Should create and retrieve a test document", async () => {
    const user = new TestModel({ name: "Hoang Phuc" });
    await user.save();
    expect(user.isNew).toBe(false);
  });

  it("Should find the test document", async () => {
    const user = await TestModel.findOne({ name: "Hoang Phuc" });
    expect(user).toBeDefined();
    expect(user.name).toBe("Hoang Phuc");
  });
});
