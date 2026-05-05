import net from "net";
import fs from "fs/promises";
import path from "path";

// client is net.Socket type

try {
  const client = net.createConnection({ host: "::1", port: 5353 }, async () => {
    
    const filePath = process.argv[2];
    const fileName = path.basename(filePath);
    const fileHandle = await fs.open(filePath, "r");
    const fileReadStream = fileHandle.createReadStream();

    console.log(process.argv);
    client.write(`filename: ${fileName}-------`);
    //data is type 0f Buffer
    fileReadStream.on("data", (data) => {
      const ok = client.write(data);
      if (!ok) {
        console.log("WriteStream paused due to lack of memory ::");
        fileReadStream.pause();
      }
    });

    client.on("drain", () => {
      console.log("drain happened !!!");
      fileReadStream.resume();
    });

    fileReadStream.on("end", async () => {
      console.log("EOF");
      await fileHandle.close();
      client.end();
    });

    client.on("error", (err) => {
      console.log("Logging the error ::", err);
    });

    client.on("close", () => {
      console.log("File closed !!!");
    });
  });
} catch (e) {
  console.log(e);
}

//*this code was just to check of fileOpen is working or not
// (async () => {
//   const fileHandle = await fs.open("./text.txt", "r");
//   const readStream = fileHandle.createReadStream();

//   readStream.on("data", (data) => {
//     console.log(data.toString("utf-8"));
//   });
// })();
