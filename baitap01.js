// let number = [];
// let count = 0;
// for ( i = 0; i < 10; i++) {
//     let input = +prompt(`Mời nhập vào số nguyên ${ i + 1}`);
//     number.push(input);
//     if(number[i] >= 10) {
//         count++;
//     }
// }
// console.log("Mảng bạn đã nhập:", number);
// console.log("Số lượng phần tử lớn hơn hoặc bằng 10 là:", count);


// let number = [];
// while (number.length < 10) {
//     let input = +prompt(`Nhập số nguyên thứ ${number.length + 1}:`);
//     number.push(input);
// }
// let max = number[0];
// let maxIndex = 0;
// for (i = 0; i < number.length; i++) {
//     if (number[i] > max) {
//         max = number[i];
//         maxIndex = i;
//     }
// }
// console.log("Mảng bạn đã nhập:", number);
// console.log("Số nguyên lớn nhất là", max);
// console.log("Vị trí số nguyên lớn nhất là", maxIndex);


// let number = [];
// while (number.length < 10) {
//     let input = +prompt(`Nhập số nguyên thứ ${number.length + 1}:`);
//     number.push(input);
// }
// let max = number[0];
// let maxIndex = 0;
// let total = number[0];
// for (i = 0; i < number.length; i++) {
//     if (number[i] > max) {
//         max = number[i];
//         maxIndex = i;
//     }
//     total += number[i];
// } 
//     let trungbinh = total / number.length;
// console.log("Mảng bạn đã nhập:", number);
// console.log("Số nguyên lớn nhất là", max);
// console.log("Vị trí số nguyên lớn nhất là", maxIndex);
// console.log("Trung bình cộng của các số là:", trungbinh);


// const number = [];

// for ( i = 0; i < 5; i++) {
//     let input = +prompt(`Mời nhập vào số nguyên ${ i + 1}`);
//     number.push(input);
//     console.log("Mảng bạn đã nhập:", number);
// } const daonguoc = number.reverse();
// console.log("Mảng đảo ngược", daonguoc);



// let number = [];
// let count = 0;
// for ( i = 0; i < 5; i++) {
//     let input = +prompt(`Mời nhập vào mảng số nguyên ${ i + 1}`);
//     number.push(input);
//     if(number[i] < 0) {
//         count++;
//     }
// }
// console.log("Mảng bạn đã nhập:", number);
// console.log("Số nguyên âm trong mảng là là:", count);


// let number = [];
// for ( i = 0; i < 10; i++) {
//     let input = +prompt(`Mời nhập vào mảng số nguyên ${ i + 1}`);
//     number.push(input);
// }
// console.log("Mảng đã nhập", number);
// let timkiem = +prompt("Mời nhập vào số nguyên cần tìm kiếm");
// timkiemIndex = -1;
// for( i = 0; i < number.length; i ++) {
//     if (number[i] === timkiem) {
//         timkiemIndex = 1;
//     }
// }
// if(timkiemIndex === -1) {
//     console.log("Number X is not in the array");
// } else {
//     console.log("Number X is in the array");
// }

// let number = [];
// for ( i = 0; i < 10; i++) {
//     let input = +prompt(`Mời nhập vào số nguyên ${ i + 1}`);
//     number.push(input);
// }
// number.sort((a,b) => b - a);
// console.log(number);


const arrayA = [];
for (i = 0; i < 10; i++) {
    let input = +prompt(`Mời nhập vào số nguyên ${i + 1}`);
    arrayA.push(input);
}
const arrayB = [];
for (i = 0; i < 10; i++) {
    let input = +prompt(`Mời nhập vào số nguyên ${i + 1}`);
    arrayB.push(input);
}
console.log(arrayA);
console.log(arrayB);
const arrayC = arrayA.concat(arrayB);
console.log(arrayC);
