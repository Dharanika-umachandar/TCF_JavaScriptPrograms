function isArmstrong(num) {
  let str = num.toString();
  let sum = 0;
  for (let digit of str) {
    sum += Math.pow(parseInt(digit), str.length);
  }
  return sum === num;
}

// Example
console.log(isArmstrong(153)); // true
console.log(isArmstrong(123)); // false