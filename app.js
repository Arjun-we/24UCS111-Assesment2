//1. Add every element in an array

let suofarr = [11,22, 33, 44, 55];
let sum = 0;

for (let i = 0; i < suofarr.length; i++) {
  sum += suofarr[i];
}

console.log("Sum of array elements:", sum);


//2. Count No.of Odd and Even Numbers in an array 
let odev = [11,22, 33, 44, 45, 6];
let odd = 0;
let even = 0;

for (let i = 0; i < odev.length; i++) {
  if (odev[i] % 2 === 0) {
    even++;
  } else {
    odd++;
  }
}

console.log("Odd:", odd, "Even:", even);

//3. Capitalize the first word of each letter

let str = "java script";
let words = str.split(" ");
let result = "";

for (let i = 0; i < words.length; i++) {
  let word = words[i];
  let capitalized = word.charAt(0).toUpperCase() + word.slice(1);
  
  result += capitalized;
  if (i < words.length - 1) {
    result += " ";
  }
}

console.log(result)