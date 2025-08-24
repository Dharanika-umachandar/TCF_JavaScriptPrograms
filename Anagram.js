function areAnagrams(str1, str2) {
  const format = str => str.toLowerCase().split('').sort().join('');
  return format(str1) === format(str2);
}

// Example
console.log(areAnagrams("listen", "silent")); // true
console.log(areAnagrams("hello", "world"));   // false