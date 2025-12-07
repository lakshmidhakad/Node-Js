const http = require('http');

const userData = [
    {
        name: "Lakshmi Dhakad",
        age: 20,
        email: 'simple.com'
    },
     {
        name: "Nikita Dhakad",
        age: 22,
        email: 'nimple.com'
    },
     {
        name: " Neetsh Dhakad",
        age: 18,
        email: 'nimplest.com'
    }
]

http.createServer((req, resp)=>{
  resp.setHeader("Content-Type","application/json");
  resp.write(JSON.stringify(userData));
  resp.end();

}).listen(6800);