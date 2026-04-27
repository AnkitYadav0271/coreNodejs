import net from "net";

const server = net.createConnection({host:"127.0.0.1",port:3099},()=>{
server.write("A simple message from simple sender");
})