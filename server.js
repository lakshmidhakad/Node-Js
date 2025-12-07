const http =  require("http")
http.createServer((request, response)=>{
    response.write("<h1> DIPIKA </h1>");
    response.end(" Karlo jo karna h");
}).listen(4800);

http.createServer((request, response)=>{
    response.write("<h1> NIKITA </h1>" );
    response.end("Nhi karna h kuch bhi");
}).listen(5800);