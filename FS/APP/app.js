const fs = require("fs/promises");
const path = require("path");

(async () => {
  const CREATE_FILE = "create a file";
  const DELETE_FILE = "delete a file";
  const RENAME_FILE = "rename a file";
  const ADD_TO_FILE = "add the file";

  const createAFile = async (path) => {
    let existingFileHandle;
    try {
      existingFileHandle = await fs.open(path.join(__dirname, path));
      existingFileHandle.close();
      return `A file already exists with file name ${path}`;
    } catch (err) {
      await fs.open(path, "w");
    }
  };

  const deleteFile = async (path) => {
    try {
      await fs.unlink(path);
    } catch (err) {
      console.log(`file ${path} does not exist`);
    }
    console.log(`delete is done`);
  };

  const renameFile = async (oldPath, newPath) => {
    try {
      await fs.rename(oldPath, newPath);
      console.log("Renaming successful");
    } catch (err) {
      console.log(`file ${oldPath} does not exist`);
    }
  };

  const addToFile = async (path, data) => {
    try {
      const openFile = await fs.open(path, "r");
      openFile.close();
    } catch (err) {
      console.log(`such file or directory does not exist`);
    }

    const openForWrite = await fs.open(path, "w");
    const res = await openForWrite.writeFile();
    console.log(res);
  };
  const commandFileHandler = await fs.open(
    path.join(__dirname, "./command.txt"),
    "r",
  );

  commandFileHandler.on("change", async () => {
    const stat = await commandFileHandler.stat();
    // the size of our buffer
    const size = stat.size;

    const buff = Buffer.alloc(size);

    //the point where we are starting the reading the file
    const offset = 0;
    // length of file till what we are trying to read
    const length = stat.size;

    // the position where we are going the start
    const position = 0;
    const content = await commandFileHandler.read(
      buff,
      offset,
      length,
      position,
    );

    const command = buff.toString("utf-8");

    //create a file

    if (command.includes(CREATE_FILE)) {
      let path = command.substr(CREATE_FILE.length + 1);
      createAFile(path);
    }

    if (command.includes(DELETE_FILE)) {
      let path = command.substring(DELETE_FILE.length + 1);
      deleteAFile(path);
    }
  });

  const watch = fs.watch(path.join(__dirname, "command.txt"));
  for await (const event of watch) {
    if (event.eventType === "change" && event.filename === "command.txt") {
      commandFileHandler.emit("change");
    }
  }
})();
