export function findSumOfArray() {
  const array = [1, 2, 3, 4, 5];
  // FIND SUM OF ARRAY
  // METHOD 1 - REDUCE
  const sumReduce = array.reduce((acc, currentValue) => acc + currentValue, 0);
  console.log('Find sum of array using REDUCE', sumReduce);
  // METHOD 2 - FOREACH
  let result = 0;
  array.forEach((item, i) => (result += item));
  console.log('Find sum of array using FOREACH', result);
  // METHOD 3 - FOR LOOP
  let result2 = 0;
  for (let i = 0; i < array.length; i++) {
    result2 += array[i];
  }
  console.log('Find sum of array using FOR LOOP', result2);
  // METHOD 4 - FOR OF
  let result3 = 0;
  for (let key of array) {
    result3 += key;
  }
  console.log('Find sum of array using FOR OF', result3);
}
