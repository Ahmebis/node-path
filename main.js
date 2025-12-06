// Q1
// function filePath(){
//     console.log({path :__filename ,
//         dir:__dirname
//     })
// }
// filePath();
///////////////////////////////////////
// Q2
// const path = require("node:path");

// function getFileName(filePath) {
//     return path.basename(filePath);
// }
// console.log(getFileName("/user/files/report.pdf"))
//////////////////////////////////////////////
// Q3
// const path = require("node:path");
// function buildPath(obj){
//     return path.format(obj)
// }
// console.log(buildPath({ dir: "/folder", name: "app", ext: ".js" }));
//////////////////////////////////////////////
// // Q4
// const path = require ('node:path')

// function getExten(ext){
//     return path.extname(ext)
// }
// console.log(getExten('/docs/readme.md'))
///////////////////////////////////////////////
// Q5
// const path = require ('node:path')
// function formatPath(parse){
//     const filePath= path.parse(parse)
//     return{
//         Name:filePath.name,
//         Ext:filePath.ext
//     }
// }
// console.log(formatPath("/home/app/main.js"))
///////////////////////////////////////////////////
// Q6
// const path = require('node:path');
// function cheeksWhether(check){
//     return path.isAbsolute(check)
// }
// console.log(cheeksWhether('/home/user/file.txt'))
/////////////////////////////////////////////////////
// Q7
// const path = require ('node:path')

// function joinSegments(...segments) {
//     return path.join(...segments);
// }
// console.log(joinSegments("src", "components", "App.js"));
//////////////////////////////////////////////////////
// Q8
// const path = require("node:path");

// function resolveAbsolute(relativePath) {
//     return path.resolve(relativePath);
// }

// console.log(resolveAbsolute("./index.js"));
////////////////////////////////////////////////////
// Q9
// const path = require("node:path")

// function joinPath(path1 , path2){
//     return path.join(path1 , path2)

// }
// console.log(joinPath("/folder1", "folder2/file.txt"));
///////////////////////////////////////////////////////////
// Q10
// const fs = require("node:fs/promises");
// const path = require("node:path");

// async function deleteFile(filePath) {
//     const fileName = path.basename(filePath);

//     try {
//         await fs.unlink(filePath);
//         console.log(`The ${fileName} is deleted.`);
//     } catch (err) {
//         console.error("Error:", err.message);
//     }
// }
// deleteFile("/path/to/file.txt");
////////////////////////////////////
// Q11
/////////////////////
// Q12
// const EventEmitter = require("node:events");
// const emitter = new EventEmitter();

// emitter.on("start", () => {
//     console.log("Welcome event triggered!");
// });

// emitter.emit("start");
//////////////////////////////////////////
// Q13
// const EventEmitter = require("node:events");
// const loginEmitter = new EventEmitter();

// loginEmitter.on("login", (username) => {
//     console.log(`User logged in: ${username}`);
// });

// loginEmitter.emit("login", "Ahmed");
//////////////////////////////////////////////
// Q14

// const fs = require("node:fs");

// function readFileSyncFn(filePath) {
//     const data = fs.readFileSync(filePath, "utf-8");
//     console.log(`the file content => "${data}"`);
// }
// readFileSyncFn("./notes.txt");
/////////////////////////////////////////////////////
// Q15
/////////////////////
//Q16
// const fs = require("node:fs");

// function directoryExists(dirPath) {
//     return fs.existsSync(dirPath);
// }

// console.log(directoryExists("./notes.txt")); 
///////////////////////////////////////////////
// Q17
// const os = require("node:os");

// function getSystemInfo() {
//     return {
//         Platform: os.platform(),
//         Arch: os.arch()
//     };
// }

// console.log(getSystemInfo());






