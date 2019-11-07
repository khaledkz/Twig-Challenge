const groupArrayElements = require('./groupArrayElements');

test('it should return the contents of the array divided into subArraySize equally sized arrays', () => {
  const expected = groupArrayElements([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 2);
  const result = [ [ 1, 2, 3, 4, 5], [ 6, 7, 8, 9 , 10 ] ];
  expect(expected).toEqual(result);
});


test('it should return the contents of the array divided into subArraySize equally sized arrays', () => {
  const expected = groupArrayElements([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 4);
  const result = [ [ 1, 2, 3 ], [ 4, 5, 6 ], [ 7, 8, 9 ], [ 10 ] ];
  expect(expected).toEqual(result);
});

test('it should return null if the original array is null', () => {
  const subArraySize = 2;
  const expected = groupArrayElements(null, subArraySize);
  const result = null;
  expect(expected).toEqual(result);
});

test('it should return undefined if the original array is undefined', () => {
  const subArraySize = 2;
  const expected = groupArrayElements(undefined, subArraySize);
  const result = undefined;
  expect(expected).toEqual(result);
});

test('it should return an empty array if the orignal array of length = 0', () => {
  const subArraySize = 0;
  const expected = groupArrayElements([], subArraySize);
  const result = [];
  expect(expected).toEqual(result);
});


test('it should return the original array if subArraySize is zero', () => {
  const subArraySize = 0;
  const expected = groupArrayElements([1,2,3,4], subArraySize);
  const result = [1,2,3,4];
  expect(expected).toEqual(result);
});

test('it should return the original array if subArraySize is 1', () => {
  const subArraySize = 1;
  const expected = groupArrayElements([1,2,3,4], subArraySize);
  const result = [1,2,3,4];
  expect(expected).toEqual(result);
});


test('it should return the original array if N is negative', () => {
  const subArraySize = -4;
  const expected = groupArrayElements([1,2,3,4], subArraySize);
  const result = [1,2,3,4];
  expect(expected).toEqual(result);
});


