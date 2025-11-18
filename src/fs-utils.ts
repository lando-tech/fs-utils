import { promises as fs } from "fs";
import { resolve } from "path";
import { EOL } from "os";

interface Options {
  encoding?: BufferEncoding;
  newline?: string;
  addNewline?: boolean;
}

function normalizeOptions(filePath: string, options: Options = {}) {
  const resolvedPath = resolve(filePath);
  const { encoding = "utf8", newline = EOL, addNewline = true } = options;
  return { resolvedPath, encoding, newline, addNewline };
}

function prepareContents(
  fileContents: string,
  { addNewline, newline }: { addNewline: boolean; newline: string }
) {
  return addNewline ? fileContents + newline : fileContents;
}

async function readFileAsync(filePath: string, options = {}) {
  const { resolvedPath, encoding } = normalizeOptions(filePath, options);
  try {
    return await fs.readFile(resolvedPath, encoding);
  } catch (err) {
    console.log(`Error reading file: ${resolvedPath}`);
    console.log(err);
    throw err;
  }
}

async function writeFileAsync(
  filePath: string,
  fileContents: string,
  options: Options = {}
) {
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

async function appendFileAsync(
  filePath: string,
  fileContents: string,
  options: Options = {}
) {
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
