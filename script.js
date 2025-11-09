function convertToRoman(num) {
  // Array of symbols and their values in descending order
  const symbols = [
    ['M', 1000],
    ['CM', 900],
    ['D', 500],
    ['CD', 400],
    ['C', 100],
    ['XC', 90],
    ['L', 50],
    ['XL', 40],
    ['X', 10],
    ['IX', 9],
    ['V', 5],
    ['IV', 4],
    ['I', 1]
  ];

  let roman = '';

  for (const [letter, value] of symbols) {
    // Append the letter as many times as it fits into num
    while (num >= value) {
      roman += letter;
      num -= value;
    }
  }

  return roman;
}

// Example usage
console.log(convertToRoman(14));    // XIV
console.log(convertToRoman(798));   // DCCXCVIII
console.log(convertToRoman(36));    // XXXVI

// Do not edit below this line
module.exports = convertToRoman;
