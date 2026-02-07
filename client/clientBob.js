const {WebSocket}=require('ws');
const ws=new WebSocket("ws://localhost:8080");

ws.on('open',()=>{
    console.log("client connected to server");
})
ws.on('message',(data)=>{
    const msg=data.toString();
    console.log('received from server:',msg);
})
setInterval(()=>{
    const data={
        id:"Bob",
        content:"ping"
    }
    ws.send(JSON.stringify(data));
},1000)