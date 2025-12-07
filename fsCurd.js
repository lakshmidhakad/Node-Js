
const fs = require("fs");

const opration = process.argv[2];
if(operation=='write'){ 
const name = process.argv[3];
const content = process.argv[4];
const fullName ='files/'+ name + '.txt';
console.log(process.argv[2]);
fs.writeFileSync(fullName, content);
}


// fs.writeFileSync("files/Apple.txt", "This is my Fruite file");

// fs.unlinkSync('files/Banana.txt');

// const data = fs.readFileSync("files/Apple.txt", "utf-8");
// console.log(data);

// fs.appendFileSync("files/Appletxt" , "and this is good for him");

