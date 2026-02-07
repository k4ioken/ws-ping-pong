const {WebSocketServer} = require('ws');
const wss=new WebSocketServer({port:8080});

wss.on('connection',(ws)=>{
    let count=0;
    console.log("server started on port 8080");
    ws.on('message',(data)=>{
        const msg=JSON.parse(data);
        if(msg.content=="ping"){
            count++;
            ws.send(`pong for Client ${msg.id} : ${count}`);
        }
    })
})
 