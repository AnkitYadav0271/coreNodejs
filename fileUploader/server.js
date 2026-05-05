import net from "net";
import fs from "fs/promises";

const server = net.createServer(() => {});
let fileHandle;
let fileStream;

server.on("connection", (socket) => {
  console.log("new Connection!!");

  socket.on("data", async (data) => {
    if (!fileHandle) {
      socket.pause();

      const boundIndex = data.indexOf("-------");
      const fileName = data.subarray(10, boundIndex).toString("utf-8");
      fileHandle = await fs.open(`storage/${fileName}`, "w");
      fileStream = fileHandle.createWriteStream();
      fileStream.write(data.subarray(boundIndex + 7));
      socket.resume();
      fileStream.on("drain", () => socket.resume());
    } else {
      if (!fileStream.write(data)) {
        socket.pause();
      }
    }
  });

  socket.on("end", () => {
    console.log("file is closed", async () => {
      if (fileHandle) await fileHandle.close();
      fileHandle = null;
      fileStream = null;
    });
  });
});

server.listen("5353", "::1", () => {
  console.log("uploader server on localhost:5353");
});
