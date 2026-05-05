import net from "net";

const server = net.createServer();
//*an array of clients object
const clients = [];

server.on("connection", (socket) => {
  console.log("client connected successful");
  const clientId = clients.length + 1;
//broadcasting the message when someone joins the chat
  clients.map((client) => {
    client.socket.write(`User ${clientId} joined!`);
  });
  socket.write(`id-${clientId}`);
  socket.on("data", (data) => {
    const dataString = data.toString("utf-8");
    const id = dataString.substring(0, dataString.indexOf("-"));
    const message = dataString.substring(dataString.indexOf("-message-") + 9);
    console.log("Logging the message :", message);
    clients.map((client) => {
      client.socket.write(`User ${clientId} : ${message}`);
    });
  });

  //broadcasting message when some one leaves the chat
  socket.on("end", () => {
    clients.map((client) => {
      client.socket.write(`User ${clientId} left!`);
    });
  });

  clients.push({ id: clientId.toString(), socket });
});
server.listen(3008, "127.0.0.1", () => {
  console.log("server has started:", server.address());
});
