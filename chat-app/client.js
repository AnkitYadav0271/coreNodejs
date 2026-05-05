import net from "net";
import readline from "readline/promises";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const clearLine = async (dir) => {
  return new Promise((resolve, reject) => {
    process.stdout.clearLine(dir, () => {
      resolve();
    });
  });
};

const moveCursor = async (dx, dy) => {
  return new Promise((resolve, reject) => {
    process.stdout.moveCursor(dx, dy, () => {
      resolve();
    });
  });
};

//id variable

let id;

//create server
//create connection are two important server

const client = await net.createConnection(
  { host: "127.0.0.1", port: 3008 },
  async () => {
    //ask function to ask question from the user
    const ask = async () => {
      //move the cursor one line up
      await moveCursor(0, -1);
      //clear that line
      await clearLine(0);
      let message = await rl.question("Enter message >");
      client.write(`${id}-message-${message}`);
    };

    client.on("data", (data) => {
      console.log();
      //move cursor up
      moveCursor(0, -1);

      //clear upward line
      clearLine(0);

      if (data.toString("utf-8").substr(0, 2) === "id") {
        id = data.toString("utf-8").substring(3);

        console.log(`your id is ${id}`);
      } else {
        ask();
        console.log(data.toString("utf-8") + " ");
      }
    });

    ask();
  },
);

client.on("end", () => {
  console.log("connection ended ");
});
