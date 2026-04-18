const { Buffer } = require("buffer");

const memoryAllocate = Buffer.alloc(4);
// const buf1 = Buffer.from([1, 2, 3, 4, 5, 6, 7]);
// const buf2 = Buffer.from(buf1);
// console.log(buf2);

const buff = Buffer.from("string", "utf-8");
console.log(buff.toString());
