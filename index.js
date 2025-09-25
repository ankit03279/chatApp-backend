const PORT = process.env.PORT || 4000;  // 4000 local testing ke liye

const io = require("socket.io")(PORT, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

console.log(`Server running on port ${PORT}`);


const users = {};

io.on('connection' , (socket) => {
    console.log("sever is started");
    socket.on('new-user-joined' , (name)=>{
        users[socket.id] = name;
        socket.broadcast.emit('user-joined' , name);
    });

    socket.on('send' , (message)=> {
        socket.broadcast.emit('recieve' , {message:message , name:users[socket.id]})
    });

    socket.on('disconnect', () => {
        socket.broadcast.emit('left', users[socket.id]);
        delete users[socket.id];
    });
})