import { write } from "fs";
import fs from "fs/promises";

(async () => {
  console.time("writeMany");
  const openFile = await fs.open("./text.txt", "w");

  const stream = openFile.createWriteStream();
  let i = 0;
  const writeMany = () => {
    while (i < 10000000) {
      const buff = Buffer.from(` ${i} `, "utf-8");
      if (i === 999999) return stream.end(buff);
      ++i;
      if (!stream.write(buff)) {
        break;
      }
    }
  };

  writeMany();
  //const buff = Buffer.alloc(16383, 10);
  //   console.log(stream.write(buff));
  //   console.log(stream.write(Buffer.alloc(1, "q")));
  stream.on("drain", () => {
    console.log("Draining");
    writeMany();
  });
  console.log(stream.writableHighWaterMark);

  stream.on("finish", () => {
    console.timeEnd("writeMany");
    openFile.close();
  });
})();
