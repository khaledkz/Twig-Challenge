 /**
 * 
 * @param { Object[] } originalArray - array of value > 0
 * @param { number } subArraySize - positive number
 * @returns return the contents of the array divided into subArraySize equally sized arrays.
 */
const groupArrayElements = (originalArray, subArraySize) => {
    const newArray = [];
    if(!originalArray || subArraySize >= originalArray.length || subArraySize <= 1){
      return originalArray
    }
    const size = Math.round(originalArray.length / subArraySize);
    while (originalArray.length > 0) {
      newArray.push(originalArray.splice(0,size))
    }
    return newArray
  };
  
  module.exports = groupArrayElements;
  