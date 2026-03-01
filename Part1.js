"use strict"

//1. Convert the string "123" to a number and add 7. (0.5 Grade)       Output Example: 130

let x="123"
x= 7 + +x
console.log(x)

//2. Check if the given variable is falsy and return "Invalid" if it is. (0.5 Grade) • Input Example: 0• Output Example: "Invalid"


function isfalsy(x) {
    if(!x){
        console.log("invalid")
    }
    return 
}
isfalsy(0)
//3. Use for loop to print all numbers between 1 and 10, skipping even numbers using continue (0.5 Grade)
// Output Example:1, 3, 5, 7, 9

for(let i=1;i<=10;i++){
    if( i % 2 !== 0){
        
      console.log(i)
    }
}


//4. Create an array of numbers and return only the even numbers using filter method. (0.5 Grade)
//Input Example: [1, 2, 3, 4, 5]
//Output Example: [2,4]

let arr=[1,2,3,4,5]
let evenNum=arr.filter(num => num % 2 === 0)
console.log(evenNum)

//5. Use the spread operator to merge two arrays, then return the merged array. (0.5 Grade)
// Input Example: [1, 2, 3], [4, 5, 6]
// Output Example: [1, 2, 3, 4, 5, 6]

let arr1=[1,2,3]
let arr2=[4,5,6]
let merge=[...arr1,...arr2]
console.log(merge)

//6. Use a switch statement to return the day of the week given a number (1 = Sunday …., 7 = Saturday). (0.5 Grade)
//Input Example: 2
//Output Example: “Monday”

x=2
switch (x) {
    case 1:
        console.log("sunday")
        
        break;
        case 2:
        console.log("monday")
        
        break;
        case 3:
        console.log("tuesday")
        
        break;

    default:
        break;
}

// 7. Create an array of strings and return their lengths using map method (0.5 Grade)
// • Input: ["a", "ab", "abc"]
// • Output Example: [1, 2, 3]

let arr3=["a", "ab", "abc"]
let len= arr3.map(arr3=>arr3.length)
console.log(len)

// 8. Write a function that checks if a number is divisible by 3 and 5. (0.5 Grade)
// • Input Example: 15
// • Output Example: “Divisible by both”

let divisible=function(x){
    if (x%3===0&& x%5===0){
        console.log("divisible by both")
    }
    else{
        console.log("not divisible by both")
    }
   return 
}
divisible(15)

// 9. Write a function using arrow syntax to return the square of a number (0.5 Grade)
// • Input Example: 5
// • Output Example: 25

const square=(x)=>x*x
console.log(square(5))

// 10.Write a function that destructures an object to extract values and returns a formatted string. (0.5 Grade)
// • Input Example: const person = {name: 'John', age: 25}
// • Output Example: 'John is 25 years old'

function destruct() {
    let obj={name: 'John', age: 25}
let {name,age}=obj
console.log(`${name} is ${age} years old`)
}

destruct()

// 11.Write a function that accepts multiple parameters (two or more) and returns their sum. (0.5 Grade)
// • Input Example: 1, 2, 3, 4, 5
// • Output Example: 15

function Sum(...x){
    let sum=0
    for(let i=0;i<x.length;i++){
         sum+= x[i];
        
    }
    return sum
}
console.log(Sum(1,2,3,4,5))

// 12. Write a function that returns a promise which resolves after 3 seconds with a 'Success' message. (0.5 Grade)
// • Output Example: “Success”



    let mypromise=new Promise((resolve,reject)=>{
        let x=true
        setTimeout(()=>{
             if(x){
            resolve("success")
        }else{
            reject("failed")
        }

    },3000 )
       
        
    })
    mypromise
    .then(result => console.log(result))  
    .catch(error => console.log(error));  

// 13. Write a function to find the largest number in an array. (0.5 Grade)
// • Input Example: [1, 3, 7, 2, 4]
// • Output Example: 7

function max(...x){
    let y=x[0]
    for(let i=1;i<x.length;i++){
      if(x[i]>y){
       y=x[i]
      }
    }
    return y
}
console.log(max(1,3,7,2,4))

// 14. Write a function that takes an object and returns an array containing only its keys. (0.5 Grade)
// • Input Example: name: "John", age: 30}
// • Output Example: ["name", "age"]

function person(obj){
    return Object.keys(obj)
}
console.log(person({ name: "John", age: 30}))

// 15. Write a function that splits a string into an array of words based on spaces. (0.5 Grade)
// • Input: "The quick brown fox"
// • Output: ["The", "quick", "brown", "fox"]

function Z(){
let sentence="The quick brown fox"
let data=sentence.split(" ")
return data
}
console.log(Z())