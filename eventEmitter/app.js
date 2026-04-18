const EventEmitter = require("events");

class Emitter extends EventEmitter {};

const myEm = new Emitter();

myEm.on('foo',()=>{
    console.log("Event happened");
})

myEm.on('foo',()=>{
    console.log("Second event emitted");
})

myEm.emit('foo');
