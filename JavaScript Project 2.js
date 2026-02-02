/*JavaScript Project 2
String Manipulation Functions
Reverse a String */
/*
function reverseString(str) {
  let reversed = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  return reversed;
}
reverseString("Love")
*/
//Count Characters

function countChar(word) {         
  let charLength = 0;            

  for (let i = 0; i < word.length; i++) {  
    charLength++;                  
  }

  console.log(charLength);         
}

countChar("Love")


function capsword(sentence) {
  let words = sentence.split(' ');
  for (let i = 0; i < words.length; i++) {
    words[i] = words[i][0].toUpperCase() + words[i].slice(1);
  }
  console.log(words.join(' '));
}

capsword("hello my nameis love");


//Array Functions:
//Find Maximum and Minimum


function findMax(arr) {
  let max = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }
  return max;
}

function findMin(arr) {
  let min = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < min) {
      min = arr[i];
    }
  }
  return min;
}

let numbers = [2, 5, 8, 1, 10];
findMax(numbers);
findMin(numbers);


//Sum of Array

function sumArray(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return sum;
}

let numbers = [2, 5, 8, 1, 10];
sumArray(numbers);

//Filter Array

function filterArray(arr) {
  let result = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > 3) {
      result.push(arr[i]);
    }
  }
  return result;
}
let numbers = [ 1, 2, 3, 12, 5, 8, 1, 10];
filterArray(numbers);


"Mathematical Functions"

//Factorial
function factorial(n) {
  let result = 1;
  for (let i = 1; i <= n; i++) {
    result = result * i;
  }
  return result;
}

factorial(7); 

//Prime Number Check
function isPrime(n) {
  if (n <= 1) {
    return false;
  }
  for (let i = 2; i < n; i++) {
    if (n % i === 0) {
      return false;
    }
  }
  return true;
}

isPrime(3); 
isPrime(18); 


//Fibonacci Sequence
function fibonacci(n) {
  let seq = [0, 1];
  for (let i = 2; i < n; i++) {
    seq[i] = seq[i - 1] + seq[i - 2];
  }
  return seq;
}

fibonacci(7); 
