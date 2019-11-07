const groupArrayElements = require('./groupArrayElements');

// Example
const example = groupArrayElements([1, 2, 3, 4, 5], 3);
// Expected Result  [ [ 1, 2 ], [ 3, 4 ], [ 5 ] ]
console.log('example', example)


// Case 1
const myList = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const size = 4;
const normalizedArr = groupArrayElements(myList, size);
// Expected Result [ [ 1, 2, 3 ], [ 4, 5, 6 ], [ 7, 8, 9 ], [ 10 ] ]
console.log('Case 1', normalizedArr)

// Case 2
const normalizedArr1 = groupArrayElements([1, 2, 3, 4, 5], 2);
// Expected Result  [ [ 1, 2, 3 ], [ 4, 5 ] ]
console.log('Case 2', normalizedArr1)

//case 3
const normalizedArr2 = groupArrayElements([], 2);
// Expected Result  []
console.log('Case 3', normalizedArr2)

//case 4
const normalizedArr3 = groupArrayElements(null, 2);
// Expected Result  null
console.log('Case 4', normalizedArr3)

//case 5
const normalizedArr4 = groupArrayElements([1], 5);
// Expected Result  [1]
console.log('Case 5', normalizedArr4)

//case 6
const normalizedArr5 = groupArrayElements(undefined, 5);
// Expected Result  undefined
console.log('Case 6', normalizedArr5)