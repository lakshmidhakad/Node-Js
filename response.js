const http = require('http');

const age = 30;
const server = http.createServer((req,resp)=>{
    resp.setHeader("Content-Type","text/html")
    resp.write(
        `<html>
        <head>
        <title>Learn code step by step</title>
        </head>
        <body>
        <h1>Hello I am cuttie </h1>
        <h2>`+age+`</h2>
        <h2>`+new Date()+`</h2>
        </body>
        </html>`
    );
   resp.end();
   process.exit();
})
server.listen(4800);