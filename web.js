const http = require('http');
const fs = require('fs');

http.createServer((req,resp)=>{
    fs.readFile('html/web.html','utf-8', (err,data)=>{
        if(err){
            resp.writeHead(500,{'cotent-type':'text/plain'});
            resp.writable('internal erver error');
            resp.end();
            return
        }
        resp.writeHead(200,{'content-text':'text/html'});
        resp.write(data);
        resp.end();
    })

}).listen(3200);