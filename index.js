// Question 1: Sum from 1 to n
function sumToN(n) {
    // TODO: use a loop to compute the sum
    let sumNumber = 0;
    for(let i = 0; i <= n; i++){
        sumNumber = sumNumber + i;
    }
    return sumNumber;
}

const input1 = "5";
const n1 = Number(input1);
console.log(sumToN(n1)); // expected: 15

// Question 2: Print all even numbers from 1 to n
function printEvens(n) {
    // TODO: loop from 1 to n and print only evens
    let evenNumber = [];
    for(let i = 1; i <= n; i++){
        if(i % 2 === 0){
            evenNumber.push(i)
        }
    }
    return evenNumber;
}

const input2 = "10";
const n2 = Number(input2);
console.log(printEvens(n2));

// Question 3: Count occurrences of a character in string
function countChar(str, ch) {
    // TODO: use a loop, don't use .filter here
    let count = [];
    let strArr = str.split("");
    // let chArr = ch.split("");
    for(let i = 0; i < strArr.length; i++){
        if(ch === strArr[i]){
            count++;
        }
    }
    return count;

}

const inputStr3 = "banana";
const inputChar3 = "a";

console.log(countChar(inputStr3, inputChar3)); // expected: 3

// Question 4: 
function findMin(arr) {
    // TODO: use a loop to track current minimum
 
    let min = arr[0]
    for(let i = 0;  i < arr.length; i++){
        if(arr[i] < min){
            min = arr[i]
        }
    }
    return min;
    
}

const input4 = "3 10 -5 20 2";
const arr4 = input4.split(" ").map(Number);

console.log(findMin(arr4)); // expected: -5

//Check max number:
function findMax(arr){
    let max = arr[0];
    for(let i= 0; i < arr.length; i++){
        if(arr[i] > max){
            max= arr[i]
        }
    }
    return max;
}


const inputmax= "3 10 -5 20 2";
const arrmax = inputmax.split(" ").map(Number);

console.log(findMax(arrmax)); 


//Question 5: Count positive, negative, and zero values:
function countSigns(arr) {
    // TODO: use a loop and three counters
    let count ={
        positive: 0,
        negative: 0 ,
        zero: 0
    };
    for(let i of arr){
        if(i > 0){
            count.positive++;
        }
        if(i < 0){
            count.negative++;
        }
        if(i == 0){
            count.zero++;
        }
    }
    return count;
}

const input5 = "1 -3 0 4 0";
const arr5 = input5.split(" ").map(Number);

console.log(countSigns(arr5));
// expected: { positive: 2, negative: 1, zero: 2 }


//Question 6: Reverse an array using a loop
function reverseArray(arr) {
    // TODO: use a loop to build a reversed array
    let reversedArr =[]
    for(let i = arr.length -1; i >= 0 ; i--){
      reversedArr.push(arr[i])
    
    }
    return reversedArr;
}

const input6 = "1 2 3 4 5";
const arr6 = input6.split(" ").map(Number);

console.log(reverseArray(arr6)); // expected: [5, 4, 3, 2, 1]

//Question 7: Sum of digits of a number
function sumOfDigits(n) {
    // TODO: convert to string OR use % 10 and Math.floor
    let sumarray = 0;
    let array = n.toString().split("");
    for(let i = 0; i < array.length; i++){
        sumarray = sumarray + parseInt(array[i]);
    }
    return sumarray;
    
}

const input7 = "1234";
const n7 = Number(input7);

console.log(sumOfDigits(n7)); // expected: 10

//Question 8: Multiplication table
function multiplicationTable(n) {
    // TODO: use a loop from 1 to 10
   
    for(let i = 1; i <= 10; i++){
       console.log(n, "x", i, "=",i * n);
    }
}

const input8 = "3";
const n8 = Number(input8);

multiplicationTable(n8);

//Question 9: First index of target in array:

function firstIndexOf(arr, target) {
    // TODO: loop and return index when found

    for(let i = 0; i <= arr.length; i++){
        if(arr[i] == target){
            return i;
        }
    }
    return -1;
}

const input9 = "10 20 30 20 40";
const arr9 = input9.split(" ").map(Number);
const target9 = 20;

console.log(firstIndexOf(arr9, target9)); // expected: 1

//Q10: Triangle pattern with *
function printTriangle(n) {
    // TODO: nested loop to build and print each row
  
    for(let i = 1 ; i < n; i++){
        let row = "";
        for(let j = 0; j < i; j ++){
            row += "*"
        
        }
        console.log(row);
    }

    
}

const input10 = "4";
const n10 = Number(input10);

printTriangle(n10);
