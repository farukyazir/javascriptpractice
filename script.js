// // // Check whether a number is positive, negative, or zero

// let arr = [10, -5, 0, 7, -2];
// let positivenumber =[];
// let Negativenumber =[];

// arr.forEach(num => {
//     if (num > 0) {
//         positivenumber.push(num);
//     } else if (num < 0) {
//         Negativenumber.push(num);
//     } else {
//         console.log("zero = " + num);
//     }
// });
// console.log("positive number = " + " "+positivenumber)
// console.log("negative number = " + " "+Negativenumber)

// // // Check whether a person is eligible to vote

// let age =0
// if (age>=18){
//     console.log("eligible to vote")
// }
// else{
//     console.log("not eligible")
// }

// // // Check whether a number is a palindrome.

// let number ="pop";
// let reverse ="";
// for(i=number.length - 1;i>=0;i--){
//     reverse=reverse+number[i];
// }
// if (reverse===number){
//     console.log("palindrome")
// }
// else{
//     console.log("not palindrome")
// }

// // // Find the Fibonacci series for N terms.

// let a=0;
// let b=1;
// for(i=0;i<10;i++){
//     console.log(a)
//     let next =a+b
//     a=b
//     b=next
// }

// // // Count the number of digits in a number

// let number="98867564"
// let count=0
// for(i=1;i<=number.length;i++){
//     count=count+1

// }
// console.log(count)

// // // Remove duplicate values

// let values =[1,7,5,8,5,1,8];
// let newvalues =[];
// for(i=0;i<values.length;i++){
//     duplicatevalue=false
//     for(j=0;j<newvalues.length;j++){
//         if(newvalues[j]===values[i]){
//              duplicatevalue=true
//         }
       
//     }
//     if(duplicatevalue===false){
//         newvalues.push(values[i]);
//     }
// }
// console.log(newvalues)

// // // Check whether the student passed or failed based on mark

// let marks=[90,85,65,30,45]
// marks.forEach(num=>{
//     if(num>=50){
//         console.log("pass"+num)
//     }
//     else{
//         console.log("fail"+num)
//     }
// })

// // // Find the largest mark from an array of student objects.

// let students = {
//     marks: [95,78, 88, 90, 56]
// };

// let largestMark = 0;

// students.marks.forEach(mark => {
//     if (mark > largestMark) {
//         largestMark = mark;
//     }
// });

// console.log(largestMark);

// // // Find students who are above 18 years old and scored more than 60.

// let students = [
//     { name: "Arun", age: 20, mark: 75 },
//     { name: "Bala", age: 17, mark: 80 },
//     { name: "Kumar", age: 21, mark: 55 },
//     { name: "Ravi", age: 19, mark: 65 }
// ];

// let result = students.filter(student => {
//     return student.age > 18 && student.mark > 60;
// });

// console.log(result);

// // Create a student result system using: Array + Object + Loop + Condition.

// let students = [
//     { name: "Arun", mark: 85 },
//     { name: "Bala", mark: 45 },
//     { name: "Kumar", mark: 72 },
//     { name: "Ravi", mark: 30 },
//     { name: "Suresh", mark: 60 }
// ];

// for (let i = 0; i < students.length; i++) {

//     if (students[i].mark >= 50) {
//         console.log(students[i].name + " - Pass - " + students[i].mark);
//     } else {
//         console.log(students[i].name + " - Fail - " + students[i].mark);
//     }

// }