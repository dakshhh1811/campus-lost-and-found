const getTestMongoUri = require("./testDatabaseConfig");

describe("test database safety", () => {
  test("refuses to run without TEST_MONGO_URI", () => {
    expect(() => getTestMongoUri({})).toThrow("TEST_MONGO_URI is required");
  });

  test("refuses databases without the _test suffix", () => {
    expect(() => getTestMongoUri({
      TEST_MONGO_URI: "mongodb://localhost:27017/lostandfound",
    })).toThrow("database name must end with '_test'");
  });

  test("accepts a MongoDB URI whose database ends in _test", () => {
    const uri = "mongodb+srv://user:pass@example.mongodb.net/lostandfound_test?retryWrites=true";
    expect(getTestMongoUri({ TEST_MONGO_URI: uri })).toBe(uri);
  });
});