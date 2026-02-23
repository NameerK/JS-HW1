function q1(x) {
    return String(x).split("").reverse().join("");
}
console.log(q1(12))

function q2(x) {
    let i = 0;
    let j = x.length-1;
    let y = true;
    while (i<x.length && y) {
        if (!(x[i] == x[j])) {
            y = false;
        }
        i++
        j--
    }
    return y
}
console.log(q2("anna"));

function q3(x) {
    const results = [];

    function combine(current, remaining) {
        
        if (current.length > 0) {results.push(current);}
       
        for (let i = 0; i < remaining.length; i++) {
        combine(current + remaining[i], remaining.slice(i + 1));
        }
    }

    combine("", x);
    return results;
}
console.log(q3("abc"));

function q4(x){
    return x.split("").sort().join("");
}
console.log(q4("gfasda"));

function q5(x){
    return x.split(" ").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
}
console.log(q5("never gonna give you up"))

function q6(x){
    if (!x || typeof x !== "string") {
        return null;
      }
    
      const words = x.trim().split(/\s+/);
    
      return words.reduce((longest, current) => {
        return current.length > longest.length ? current : longest;
      }, "");
}
console.log(q6("Web Development Tutorial"))

function q7(x){
    if (!x || typeof x !== "string") {
        return null;
      }
    
      const vowels = x.match(/[aeiou]/gi);
    
      return vowels ? vowels.length : 0;
}
console.log(q7("The quick brown fox"))

function q8(x){
    if (x < 2) return false;
    if (x === 2) return true;
    if (x % 2 === 0) return false;

    for (let i = 3; i <= Math.sqrt(x); i += 2) {
        if (x % i === 0) return false;
    }

    return true;
}
console.log(q8(7))

function q9(x){
    const type = typeof x;

    switch (type) {
        case "number":
        return `"${x}" is a Number`;
        case "string":
        return `"${x}" is a String`;
        case "boolean":
        return `"${x}" is a Boolean`;
        case "function":
        return `"${x.name || "anonymous"}" is a Function`;
        case "object":
        if (x === null) return `"null" is an Object`;
        if (Array.isArray(x)) return `"${JSON.stringify(x)}" is an Array (type: Object)`;
        return `"${JSON.stringify(x)}" is an Object`;
        case "undefined":
        return `"${x}" is Undefined`;
        default:
        return `Unknown type`;
    }
}
console.log(q9("123"))

function q10(x){
    if (typeof x !== "number" || x <= 0 || !Number.isInteger(x)) {
        return "Invalid input: please provide a positive integer";
      }
    
      const matrix = [];
    
      for (let i = 0; i < x; i++) {
        matrix[i] = [];
        for (let j = 0; j < x; j++) {
          matrix[i][j] = i === j ? 1 : 0;
        }
      }
    
      return matrix;
}
console.log(q10(3))

function q11(x){
    if (!Array.isArray(x) || x.length < 2) {
        return "Invalid input: please provide an array with at least 2 numbers";
      }
    
      if (x.some(item => typeof item !== "number" || isNaN(item))) {
        return "Invalid input: array must contain numbers only";
      }
    
      const unique = [...new Set(x)].sort((a, b) => a - b);
    
      if (unique.length < 2) {
        return "Invalid input: array must contain at least 2 unique numbers";
      }
    
      return {
        secondLowest:   unique[1],
        secondGreatest: unique[unique.length - 2]
      };
}
console.log(q11([1, 2, 3, 4, 5]))

function q12(x){
    if (x === 1) return false;
    
    let sumOfDivisors = 1;
    
    for (let i = 2; i <= Math.sqrt(x); i++) {
        if (x % i === 0) {
            sumOfDivisors += i;
            
            if (i !== x / i) {
                sumOfDivisors += x / i;
            }
        }
    }

    return sumOfDivisors === x;
}
console.log(q12(6))

function q13(x){
    const factors = [];

  for (let i = 1; i <= Math.sqrt(x); i++) {
    if (x % i === 0) {
      factors.push(i);
      if (i !== x / i) {
        factors.push(x / i);
      }
    }
  }

  return factors.sort((a, b) => a - b);
}
console.log(q13(6))

function q14(amount, coins){
    const sortedCoins = [...coins].sort((a, b) => b - a);
    const result = [];
    let remaining = amount;
  
    for (let coin of sortedCoins) {
      while (remaining >= coin) {
        result.push(coin);
        remaining -= coin;
      }
    }
  
    if (remaining > 0) {
      return `Cannot make exact change for ${amount} with the given coins`;
    }
  
    return result;
}
console.log(q14(46,[25, 10, 5, 2, 1]))

function q15(base, exponent){
    if (exponent === 0) return 1;
    if (base === 0) return 0;
    if (base === 1) return 1;

    let result = 1;
    let isNegativeExponent = exponent < 0;
    let absExponent = Math.abs(exponent);

    for (let i = 0; i < absExponent; i++) {
        result *= base;
    }

    if (isNegativeExponent) {
        result = 1 / result;
    }

    return result;
}
console.log(q15(2,10))

function q16(x){
    const result = [];

  for (let char of x) {
    if (!result.includes(char)) {
      result.push(char);
    }
  }

  return result.join("");
}
console.log(q16("thequickbrownfoxjumpsoverthelazydog"))

function q17(x){
    let letterCount = {};

    for (let char of x.toLowerCase()) {
        if (char.match(/[a-z]/)) {
          letterCount[char] = (letterCount[char] || 0) + 1;
        }
      }
    
      return letterCount;
}
console.log(q17("aaabbc"))

function q18(x,arr){
    const sortedArr = [...arr].sort((a, b) => a - b);

    let left  = 0;
    let right = sortedArr.length - 1;
    let steps = 0;

     while (left <= right) {
        steps++;
        let mid = Math.floor((left + right) / 2);

        if (sortedArr[mid] === x) {
            console.log(`Found ${x} at index ${mid} in ${steps} step(s)!`);
            return mid;
        } else if (sortedArr[mid] < x) {
            console.log(`${x} is greater than ${sortedArr[mid]} → Search RIGHT half`);
            left = mid + 1;
        } else {
            console.log(`${x} is less than ${sortedArr[mid]} → Search LEFT half`);
            right = mid - 1;
        }
  }

  console.log(`Target ${x} not found in array`);
  return -1;
}
console.log(q18(5,[1,2,3,4,5,6,7,8,9,10]))

function q19(x,arr){
    const result = arr.filter(item => item > x);

    if (result.length === 0) {
      return `No elements found larger than ${x}`;
    }
  
    return result;
}
console.log(q19(5,[1,2,3,4,5,6,7,8,9]))

function q20(x){
    const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let id = "";

    for (let i = 0; i < x; i++) {
        const randomIndex = Math.floor(Math.random() * characters.length);
        id += characters[randomIndex];
    }

    return id;
}
console.log(q20(10))
console.log(q20(10))

function q21(arr,x){
    const result = [];

    function combine(start, current) {
      if (current.length === x) {
        result.push([...current]);
        return;
      }
  
      for (let i = start; i < arr.length; i++) {
        current.push(arr[i]);
        combine(i + 1, current);
        current.pop();
      }
    }
  
    combine(0, []);
    return result;
}
console.log(q21([1,2,3],2))

function q22(str,letter){
    const lowerStr    = str.toLowerCase();
    const lowerLetter = letter.toLowerCase();
    let count         = 0;

    for (let char of lowerStr) {
        if (char === lowerLetter) {
        count++;
        }
    }

    return count;
}
console.log(q22("asdggrdhyjyujku","u"))

function q23(x){
    const charCount = {};

    for (let char of x) {
        charCount[char] = (charCount[char] || 0) + 1;
    }

    for (let char of x) {
        if (charCount[char] === 1) {return char;}
    }

    return "No non-repeated character found";
}
console.log(q23("aaabbcd"))

function q24(x){
    const sortedArr = [...x];
    const n = sortedArr.length;
    let swaps = 0;
    let passes = 0;

    for (let i = 0; i < n - 1; i++) {
        passes++;
        let swapped = false;

        for (let j = 0; j < n - i - 1; j++) {
            if (sortedArr[j] > sortedArr[j + 1]) {
                let temp         = sortedArr[j];
                sortedArr[j]     = sortedArr[j + 1];
                sortedArr[j + 1] = temp;

                swaps++;
                swapped = true;
            }
        }

        if (!swapped) {
        break;
        }
    }
    console.log(`Sorted array: [${sortedArr}]`);
    return sortedArr;
}
console.log(q24([1,5,3,7,2,9,1]))

function q25(x){
    const longest = x.reduce((longestSoFar, current) => {
        return current.length > longestSoFar.length ? current : longestSoFar;
      }, "");
    
    return longest;

}
console.log(q25(["Australia", "Germany", "United States of America"]))

function q26(x){
    let start=0;
    let maxLength=0;
    let maxStart=0;
    const charIndex={};

    for (let end = 0; end < x.length; end++) {
        const char = x[end];

        if (charIndex[char] !== undefined && charIndex[char] >= start) {
            start = charIndex[char] + 1;
        }

        charIndex[char] = end;

        if (end - start + 1 > maxLength) {
            maxLength = end - start + 1;
            maxStart  = start;
        }
  }

  const longestSub = x.substring(maxStart, maxStart + maxLength);

  return longestSub;
}
console.log(q26("abcdefgrrrrrrrrrrrrrrrrrrrrhijk"))

function q27(x){
    if (x.length === 1) {
        return x;
      }
    
      // Helper: expand around center to find palindrome
      function expandAroundCenter(left, right) {
        while (left >= 0 && right < x.length && x[left] === x[right]) {
          left--;
          right++;
        }
        return x.substring(left + 1, right);
      }
    
      // Helper: find all maximal palindromic substrings
      function findAllMaximalPalindromes() {
        const palindromes = new Set();
    
        for (let i = 0; i < x.length; i++) {
          // Odd length palindromes  (e.g "aba")
          const odd  = expandAroundCenter(i, i);
          if (odd.length > 1) palindromes.add(odd);
    
          // Even length palindromes (e.g "abba")
          const even = expandAroundCenter(i, i + 1);
          if (even.length > 1) palindromes.add(even);
        }
    
        // Filter to only maximal palindromes (not contained in a larger one)
        return [...palindromes].filter(p =>
          ![...palindromes].some(other => other !== p && other.includes(p))
        );
      }
    
      let start     = 0;
      let maxLength = 0;
    
      // Expand around every center to find longest palindrome
      for (let i = 0; i < x.length; i++) {
        // Odd  length: single center  (e.g "racecar" → center = "e")
        const odd  = expandAroundCenter(i, i);
        // Even length: double center  (e.g "abba"    → center = "bb")
        const even = expandAroundCenter(i, i + 1);
    
        const longer = odd.length >= even.length ? odd : even;
    
        if (longer.length > maxLength) {
          maxLength = longer.length;
          start     = x.indexOf(longer);
        }
      }
    
      const allMaximal        = findAllMaximalPalindromes();
      const longestPalindromes = allMaximal.filter(p => p.length === maxLength);
    
      return longestPalindromes;
}
console.log(q27("abracadabra"))

function add(a, b)      { return a + b; }
function q28(a, b, operation){
  return `Result: ${operation(a, b)}`;
}
console.log(q28(10, 5, add));

function q29(){
    return q29.name;
}
console.log(q29());