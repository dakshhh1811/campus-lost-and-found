function getTestMongoUri(environment = process.env) {
  const uri = environment.TEST_MONGO_URI;
  if (!uri) {
    throw new Error("TEST_MONGO_URI is required to run the API tests.");
  }

  let parsedUri;
  try {
    parsedUri = new URL(uri);
  } catch {
    throw new Error("TEST_MONGO_URI must be a valid MongoDB connection URI.");
  }

  if (!['mongodb:', 'mongodb+srv:'].includes(parsedUri.protocol)) {
    throw new Error("TEST_MONGO_URI must be a valid MongoDB connection URI.");
  }

  const databaseName = decodeURIComponent(
    parsedUri.pathname.split("/").filter(Boolean)[0] || ""
  );
  if (!databaseName.endsWith("_test")) {
    throw new Error("Refusing to run tests: the TEST_MONGO_URI database name must end with '_test'.");
  }

  return uri;
}

module.exports = getTestMongoUri;