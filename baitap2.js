// Sử dụng var
console.log("var counter trước khi gán:", counter); // undefined (hoisting)
var counter = 10;
console.log("var counter sau khi gán:", counter);

// Sử dụng let
// console.log("let counter trước khi gán:", counterLet); // Lỗi ReferenceError (không hoisting như var)
let counterLet = 20;
console.log("let counter sau khi gán:", counterLet);

// Sử dụng const
// console.log("const counter trước khi gán:", counterConst); // Lỗi ReferenceError (không hoisting như var)
const counterConst = 30;
console.log("const counter sau khi gán:", counterConst);

/*
Khác biệt:
- var được hoisting (kéo lên đầu), giá trị trước khi gán là undefined.
- let và const không được truy cập trước khi khai báo (TDZ - Temporal Dead Zone), sẽ báo lỗi nếu truy cập trước khi gán.
- const phải gán giá trị ngay khi khai báo và không thể thay đổi giá trị sau đó.
*/