import { promises as fs } from "fs";
import { resolve } from "path";
import { EOL } from "os";

function normalizeOptions(filePath, options = {}) {
  const resolvedPath = resolve(filePath);
  const { encoding = "utf8", newline = EOL, addNewline = true } = options;
  return { resolvedPath, encoding, newline, addNewline };
}

function prepareContents(fileContents, { addNewline, newline }) {
  return addNewline ? fileContents + newline : fileContents;
}

async function readFileAsync(filePath, options = {}) {
  const { resolvedPath, encoding } = normalizeOptions(filePath, options);
  try {
    return await fs.readFile(resolvedPath, encoding);
  } catch (err) {
    console.log(`Error reading file: ${resolvedPath}`);
    console.log(err);
    throw err;
  }
}

async function writeFileAsync(filePath, fileContents, options = {}) {
  const { resolvedPath, encoding, newline, addNewline } = normalizeOptions(
    filePath,
    options
  );
  const contents = prepareContents(fileContents, {
    addNewline: addNewline,
    newline: newline,
  });
  try {
    await fs.writeFile(resolvedPath, contents, encoding);
    return resolvedPath;
  } catch (err) {
    console.log(`Error writing to file: ${resolvedPath}`);
    console.log(err);
    throw err;
  }
}

async function appendFileAsync(filePath, fileContents, options = {}) {
  // Specify options for helper function
  const { resolvedPath, encoding, newline, addNewline } = normalizeOptions(
    filePath,
    options
  );
  // Add newline if flag is present using helper function
  const contents = prepareContents(fileContents, {
    addNewline: addNewline,
    newline: newline,
  });
  try {
    // Ensure file exists, create it otherwise
    await fs.access(resolvedPath).catch(async () => {
      await fs.writeFile(resolvedPath, "", encoding);
    });
    // Append contents to file
    await fs.appendFile(resolvedPath, contents, encoding);
    return resolvedPath;
  } catch (err) {
    console.log(`Error appending to file: ${resolvedPath}`);
    console.log(err);
    throw err;
  }
}

export { readFileAsync, writeFileAsync, appendFileAsync };
