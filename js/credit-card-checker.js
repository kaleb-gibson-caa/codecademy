// All valid credit card numbers
const valid1 = [4, 5, 3, 9, 6, 7, 7, 9, 0, 8, 0, 1, 6, 8, 0, 8];
const valid2 = [5, 5, 3, 5, 7, 6, 6, 7, 6, 8, 7, 5, 1, 4, 3, 9];
const valid3 = [3, 7, 1, 6, 1, 2, 0, 1, 9, 9, 8, 5, 2, 3, 6];
const valid4 = [6, 0, 1, 1, 1, 4, 4, 3, 4, 0, 6, 8, 2, 9, 0, 5];
const valid5 = [4, 5, 3, 9, 4, 0, 4, 9, 6, 7, 8, 6, 9, 6, 6, 6];

// All invalid credit card numbers
const invalid1 = [4, 5, 3, 2, 7, 7, 8, 7, 7, 1, 0, 9, 1, 7, 9, 5];
const invalid2 = [5, 7, 9, 5, 5, 9, 3, 3, 9, 2, 1, 3, 4, 6, 4, 3];
const invalid3 = [3, 7, 5, 7, 9, 6, 0, 8, 4, 4, 5, 9, 9, 1, 4];
const invalid4 = [6, 0, 1, 1, 1, 2, 7, 9, 6, 1, 7, 7, 7, 9, 3, 5];
const invalid5 = [5, 3, 8, 2, 0, 1, 9, 7, 7, 2, 8, 8, 3, 8, 5, 4];

// Can be either valid or invalid
const mystery1 = [3, 4, 4, 8, 0, 1, 9, 6, 8, 3, 0, 5, 4, 1, 4];
const mystery2 = [5, 4, 6, 6, 1, 0, 0, 8, 6, 1, 6, 2, 0, 2, 3, 9];
const mystery3 = [6, 0, 1, 1, 3, 7, 7, 0, 2, 0, 9, 6, 2, 6, 5, 6, 2, 0, 3];
const mystery4 = [4, 9, 2, 9, 8, 7, 7, 1, 6, 9, 2, 1, 7, 0, 9, 3];
const mystery5 = [4, 9, 1, 3, 5, 4, 0, 4, 6, 3, 0, 7, 2, 5, 2, 3];

// An array of all the arrays above
const batch = [valid1, valid2, valid3, valid4, valid5, invalid1, invalid2, invalid3, invalid4, invalid5, mystery1, mystery2, mystery3, mystery4, mystery5];


// Add your functions below:
/*
function validateCred(arr) {
  for ( let i = arr.length - 1; i > 0; i--) {
    for ( let j = 0; j < i; j++) {
      arr[j] *= 2;
      if (arr[j] > 9) arr[j] -= 9;
    }
    console.log(arr);
  }
  let sum = 0;
  arr.forEach(val => sum += val);
  console.log(sum)
  console.log('Complete');
  return sum % 10 === 0;
}

In this function, I thought the Luhn algorithm continuously doubled the digits starting from the end until no more digits were left to double inside the credit card

The Luhn function instead uses a swap pattern to notdouble, double. In a credit card number in the entire array.
*/

function validateCred( arr ) {
  let toDouble = false;
  let sum = 0;
  for (let i = arr.length - 1; i >= 0; i--) {
    if (toDouble) {
      arr[i] * 2 > 9
      ? sum += arr[i] * 2 - 9
      : sum += arr[i] * 2;
    } else {
      sum += arr[i]
    }
    toDouble = !toDouble;
  }
  return sum % 10 === 0;
}

function findInvalidCards( arr ) {
  let newArr = [];
  arr.forEach(arrNest1 => {
    newArr.push(validateCred(arrNest1));
  });
  return newArr;
}

function idInvalidCardCompanies( arr, fun ) {
  let companyList = {};
  const result = fun(arr);

  const companiesByFirst = {
    '3': 'Amex (American Express)',
    '4': 'Visa',
    '5': 'Mastercard',
    '6': 'Discover'
  };

  let company = '';

  arr.forEach((val, index) => {
    company = companiesByFirst[`${val[0]}`];
    if ( !result[index] ) {
      if ( Object.keys(companyList).findIndex( find => company === find ) === -1 ) {
        companyList[`${company}`] = [ val ];
      } else {
        companyList[`${company}`].push(val);
      }
    }
  })
  return companyList;
}

console.log(idInvalidCardCompanies(batch, findInvalidCards));
const invalidCards = findInvalidCards(batch);
console.log(invalidCards);

/*

The Lohn alroithm states:
* the last digit stays, following a double, no double starting from the end.
* It should therefore scan the opoosite direction due to the nature of how users type numbers (left to right)

If a user must type at least 2 digits to create a valid card. which in that case, the only two valid card numbers are:

18
26
34
42
59
67
75
83
91


For 3 digits:

0: + 2 digits:

1:



000 109 208 307 406
018 117 216 315 414
026 125 224 323 422
034 133 232 331 430
042 141 240 349 448
059 158 257 356 455
067 166 265 364 463
075 174 273 372 471
083 182 281 380 489
091 190 299 398 497




901, 802, 703, 604, 505, 406, 307, 208, 109

*/

// I.E : 1234
/*
1. Randomize how many 3-digit sums and 2 digit sums should be included.
  * Use 2x + 3x to determine maximum amount of 3-digit signatures
  * I.E. If 12:
  *    - if num % 3 === 0, Math.random() * num / 3
  *    - if num % 3 === 1, 
  *      forumula 7 + 3x
  *     count3Digits = Math.random() * (); count2digits = 
  *       
  *    - if num % 3 === 2, Math.random() * num / 3
  *        - 3(2-4)
  *   
  * At that point determine the locations of those random signatures in the Cred Card Number
*/

const setRandomDigits = (num) => {
  /*
  setRandomDigits
  returns two inetgers
  1. threeDigits - the amount of 3-digit credit card patterns defined under the Luhn Algorithm
  2. twoDigits - the amount of 2-digit credit card patterns defined under the Luhn Algorithm

  expr - A modularithmic function that returns the pattern: 0, 4, 2, 0, 4, etc.

           8*(x mod 3)
  f(x) = ---------------
          4 ^ (x mod 3)
  
  f(0) = 0, f(2) = 2, f(64) = 4
  */

  let twoDigits = 0;
  let threeDigits = 0;

  const expr = (num2 = 1) => (8 * num2 * (num % 3) ) / (4 ** (num % 3));
  const div = (num - expr(2)) / 3;
  

  threeDigits = Math.floor(Math.random() * div + 1);
  if (div % 2 === 1 && threeDigits % 2 === 0 ) threeDigits++
  if (div % 2 === 0 && threeDigits % 2 === 1 ) threeDigits--;

  twoDigits = expr() + ((div - threeDigits) * 3) / 2
  // Final Changes
  return [threeDigits, twoDigits]

  // Previous Code
  /*
  if (num % 3 === 0) {
    div = num / 3;
    if (div % 2 === 1) {
      threeDigits = Math.floor(Math.random() * div + 1);
      if (threeDigits % 2 === 0 ) threeDigits++;
    } else {
      threeDigits = Math.floor(Math.random() * div + 1);
      if (threeDigits % 2 === 1 ) threeDigits--;
    }

    div -= threeDigits;
    twoDigits = (div * 3) / 2;

  } else if ( num % 3 === 1) {
    div = (num - 4) / 3;
    if (div % 2 === 1) {
      threeDigits = Math.floor(Math.random() * div + 1);
      if (threeDigits % 2 === 0 ) threeDigits++;
    } else {
      threeDigits = Math.floor(Math.random() * div + 1);
      if (threeDigits % 2 === 1 ) threeDigits--;
    }
    div -= threeDigits;
    twoDigits = 2 + (div * 3) / 2

  } else if (num % 3 === 2) {
    div = (num - 2) / 3;
    if (div % 2 === 1) {
      threeDigits = Math.floor(Math.random() * div + 1);
      if (threeDigits % 2 === 0 ) threeDigits++;
    } else {
      threeDigits = Math.floor(Math.random() * div + 1);
      if (threeDigits % 2 === 1 ) threeDigits--;
    }
    div -= threeDigits;
    twoDigits = 1 + (div * 3) / 2;
  }
  */
}

function convertToValid( str) {  

  const currArr = str.split('');
  const num = currArr.length
  let [threeDigits, twoDigits] = setRandomDigits(num);
  // console.log(`3 digit signatures: ${threeDigits}\n2 digit signatures: ${twoDigits}\nNumber of chars: ${num}`);

  let [x, y, z, index, newArr] = [0, 0, 0, 0, []]
  
  do {
    pick = threeDigits && twoDigits 
    ? ['A', 'B'][Math.floor(Math.random() * 2)] 
    : threeDigits || twoDigits

    if (pick === 'A' || pick === twoDigits) {
      y = Number(currArr[index])
      x = ((-(y * 2) % 10) + 10) % 10;
      
      newArr.push(y, x);
      index += 2;
      twoDigits--;
    } else {
      y = Number(currArr[index])
      z = Number(currArr[index + 1]);
      x = ((-(y + z * 2) % 10) + 10) % 10;

      newArr.push(y, z, x);
      index += 3;
      threeDigits--;
    }
  } while (threeDigits || twoDigits)

  return newArr;
} 

console.log(convertToValid(`${Math.floor(Math.random() * 10E15)}`))