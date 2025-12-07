// Syncronous

// console.log("Apple");
// console.log("Banana");
// console.log("Grapes");

// Asyncrounous

// console.log("hello1");
// setTimeout(()=>{
//   console.log("hello2");
// },2000);
// console.log("hello3");

const data = FileSystem.readFileSync("text/peter.txt", "utf-8" );
console.log(data);

console.log("end script");

