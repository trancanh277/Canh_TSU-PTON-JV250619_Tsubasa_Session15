// let arr = ['c', 's', 'c', '2', '6', '1'];
// let arr2D = [[], []];
// for (i = 0; i < arr.length; i++) {
//     if (!isNaN(arr[i])) {
//         arr2D[0].push(arr[i]);
//     }
//     else {
//         arr2D[1].push(arr[i]);
//     }
// } 
//  let result = arr2D[0].join("") + arr2D[1].join("");
// console.log("Mảng đảo ngược", result);


// let arr = [];
// for ( i = 0; i < 5; i++) {
//     let input = prompt( `Mời nhập vào mảng ký tự thứ: ${i + 1}`);
//     arr.push(input);
// } 
// for ( i = 0; i < arr.length; i++) {
//     if ( !isNaN(arr[i])) {
//     console.log(arr[i]);
// }
// }


// let arr = [ "Hello world",
//     15,
//     "training",
// ];
// let str = arr.join("");
// let count = str.length;
// console.log(str);
// console.log("Số ký tự trong chuỗi là:", count);


// let arr = ["Math", "Music",
// "Art",
// ];
// let a = prompt("Mời nhập vào chuỗi ký tự a");
// arr.push(a);
// let b = prompt("Mời nhập vào chuỗi ký tự b");
// arr.push(b);
// if(a.toLowerCase === b.toLowerCase) {
//     console.log("Hai chuỗi a và b giống nhau");
// }
// else{
//     console.log( "Hai chuôic khác nhau");
// }


let arr = [];
while (arr.length < 3) {
    let input = prompt(`Nhập chuỗi ký tự thứ: ${arr.length + 1}:`);
    arr.push(input);
    
}
for ( i = 0; i < arr.length; i++) {
arr[i] = arr[i].replaceAll("-", "_");
} console.log(arr);


