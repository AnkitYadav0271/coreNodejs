import fs from "fs/promises";

(async () => {
  const fileHandleRead = await fs.open("../write_many/text.txt", "r");

  const writeFileHand = await fs.open("./dest.txt", "w");
  const writeStream = writeFileHand.createWriteStream();
  const readStream = fileHandleRead.createReadStream();
  let split = "";
  console.time("readStream");
  readStream.on("data", (chunk) => {
    const numbers = chunk.toString("utf-8").split(" ");
    if (
      Number(numbers[numbers.length - 2]) + 1 !==
      Number(numbers[numbers.length - 1])
    ) {
      split = numbers[numbers.length - 1];
    }

    if (Number(numbers[0]) !== Number(numbers[1]) - 1) {
      if (split) {
        numbers[0] = numbers[0].trim() + split.trim();
      }
    }

    numbers.forEach((num) => {
      let n = Number(num);
      {
        if (n % 2 === 0) {
          if (!writeStream.write(" " + n + " ")) {
            readStream.pause();
          }
        }
      }
    });
    console.log("________________________");
    console.log(chunk);
  });

  writeStream.on("drain", () => {
    readStream.resume();
  });

  console.timeEnd("readStream");
})();
