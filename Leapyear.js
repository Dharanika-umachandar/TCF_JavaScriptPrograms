function isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}

// Example
console.log(isLeapYear(2024)); // true
console.log(isLeapYear(2023)); // false