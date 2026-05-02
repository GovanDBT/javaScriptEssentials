// Global scope
var globalVar = "I am a global-scoped var";
let globalLet = "I am a global-scoped let";
const globalConst = "I am a global-scoped const";

// Block scope
{
    var blockVar = "I am a block-scoped var";
    let blockLet = "I am a block-scoped let";
    const blockConst = "I am a block-scoped const";
}

console.log(globalVar);
console.log(globalLet);
console.log(globalConst);
// console.log(blockVar);
// console.log(blockLet);

function show() {
    var functionVar = "I'm a block-scoped var";
    let functionLet = "I'm a block-scoped var";
    const functionConst = "I'm a block-scoped const";
}

show();

console.log(functionVar);
console.log(functionLet);
console.log(functionConst);