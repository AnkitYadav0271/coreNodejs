import fs from "fs/promises";
//memory  usage is around 1 gb
// speed complexity and space complexity
// algorithm and data structures
// execution time

//owr own stream solutions
// (async ()=>{
// const destFile = await fs.open("text-copy.txt","w");
// const result = await fs.readFile("../Streams/write_many/text.txt");
// await destFile.write(result);
// console.log(result);
// })();

// (async () => {
//   console.time("data");
//   const destFile = await fs.open("text-copy.txt", "w");
//   const srcFile = await fs.open("../Streams/write_many/text.txt", "r");

//   let bytesRead = -1;
//   while (bytesRead !== 0) {
//     const readResult = await srcFile.read();
//     bytesRead = readResult.bytesRead;
//     destFile.write(readResult.buffer);
//   }
// })();

(async () => {
  console.time("data");
  const destFile = await fs.open("text-copy.txt", "w");
  const srcFile = await fs.open("../Streams/write_many/text.txt", "r");

  const readStream = srcFile.createReadStream();
  const writeStream = destFile.createWriteStream();

  console.log(readStream.pipe(writeStream));

  console.timeEnd("data");
})();
