import { describe, test, afterEach, expect } from "vitest";
import {
  readFileAsync,
  writeFileAsync,
  appendFileAsync,
} from "../src/fs-utils.js";
import { promises as fs } from "fs";
import { resolve } from "path";
import { EOL } from "os";
import { randomUUID } from "crypto";

const TEST_FILE = resolve(`test-${randomUUID()}.txt`);
const ENCODING = "utf8";

describe("fs-utils", () => {
  afterEach(async () => {
    try {
      await fs.unlink(TEST_FILE);
    } catch (err) {
      if (err.code !== "ENOENT") throw err;
    }
  });

  test("writeFileAsync writes content", async () => {
    await writeFileAsync(TEST_FILE, "Hello World");
    const contents = await fs.readFile(TEST_FILE, ENCODING);
    expect(contents).toBe("Hello World" + EOL);
  });

  test("appendFileAsync appends content", async () => {
    await writeFileAsync(TEST_FILE, "Line 1");
    await appendFileAsync(TEST_FILE, "Line 2");
    const contents = await fs.readFile(TEST_FILE, ENCODING);
    expect(contents).toBe("Line 1" + EOL + "Line 2" + EOL);
  });

  test("readFileAsync reads content", async () => {
    await writeFileAsync(TEST_FILE, "Read me");
    const contents = await readFileAsync(TEST_FILE);
    expect(contents).toBe("Read me" + EOL);
  });
});

