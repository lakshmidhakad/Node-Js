const http = require('http');
http.createServer((req,resp)=>{
    console.log(req.headers.host);
   
    if(req.url == "/" ) {
        resp.write("<h1>home Pages</h1>")
    } 
    else if(req.url == "/login") {
        resp.write("<h1>Login Page</h1>")
    }
    else{
        resp.write("<h1>Other page</h1>");
    }

    resp.end("Hello");

}).listen(5800) 