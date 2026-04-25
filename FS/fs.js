// const fs = require("fs");

// const data = fs.readFileSync("./text.txt");
// console.log(data.toString("base64"));

/* Promise api for handling file  */

const fs = require("fs/promises");
const path = require("path");

(async () => {
  try {
    const src = path.join(__dirname, "text.txt");
    const dest = path.join(__dirname, "copied-file-text.txt");
    fs.copyFile(src, dest);
  } catch (err) {
    console.log(err);
  }
})();

/* Callback api */

//
//Asynchronous

// const fs = require("fs");

// fs.copyFileSync("text.txt","copy-file-sync.txt");
