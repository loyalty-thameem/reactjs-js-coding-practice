export function inputExpectProblem() {
  // PROBLEM 1
  // const array2 = [1,2,3,4,5,6] expect output = [[1,2],[3,4],[5,6]]
  const array = [1, 2, 3, 4, 5, 6];
  // METHOD 1 - FOR LOOP
  let result = [];
  for (let i = 0; i < array.length; i += 2) {
    if (i + 1 < array.length) {
      result.push([array[i], array[i + 1]]);
    } else {
      result.push([array[i]]);
    }
  }
  console.log('result for loop is:', result);
  // PROBLEM 2
  // SEPERATE ARRAY ELEMENT ODD AND EVEN NUMBERS USE SAME ARRAY
  // METHOD 1 - FILTER
  const oddNumber = array.filter((item) => item % 2 !== 0);
  console.log('old number using filter ', oddNumber);
  const evenNumber = array.filter((item) => item % 2 === 0);
  console.log('even number using filter ', evenNumber);
  // IN FUNCTION WAY
  function splitOddEven(arr) {
    const odd = arr.filter((i) => i % 2 !== 0);
    const even = arr.filter((i) => i % 2 === 0);
    return {
      odd,
      even,
    };
  }
  const { odd, even } = splitOddEven(array);
  console.log('splited by function login result odd', odd);
  console.log('splited by function login result even', even);
  // METHOD 2 - FOR LOOP
  let oddNum = [];
  let evenNum = [];
  for (let i = 0; i < array.length; i++) {
    if (array[i] % 2 !== 0) {
      oddNum.push(array[i]);
    } else {
      evenNum.push(array[i]);
    }
  }
  console.log('for loop odd', oddNum);
  console.log('for loop even', evenNum);
  // SUM OF ODD AND EVEN NUMBER
  const sumOfOdd = oddNum.reduce((acc, curVal) => acc + curVal, 0);
  const sumOfEven = evenNum.reduce((acc, curVal) => acc + curVal, 0);
  console.log('sum of odd', sumOfOdd);
  console.log('sum of even', sumOfEven);
}
