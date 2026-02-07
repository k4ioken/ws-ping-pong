const {WebSocket}=require('ws');

const ws=new WebSocket('ws://localhost:8080');

ws.on('open',()=>{
    console.log("client connected to server");
})
ws.on('message',(data)=>{
        console.log('received from server:',data.toString());
    })
    setInterval(()=>{
        const data={
            id:"Alice",
            content:"ping"
        }
        ws.send(JSON.stringify(data));
    },1000)