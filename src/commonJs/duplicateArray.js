export function duplicateArray() {
  const array = [1, 2, 3, 3, 4, 4, 5];

  // METHOD 1 - FOR LOOP
  let result = [];
  for (let i = 0; i < array.length; i++) {
    if (!result.includes(array[i])) {
      result.push(array[i]);
    }
  }
  console.log('result for loop duplicate array', result);
  // METHOD 2 - FOREACH
  let result2 = [];
  array.forEach((item) => {
    if (!result2.includes(item)) {
      result2.push(item);
    }
  });
  console.log('result forEach duplicate array', result2);
  // METHOD 3 - FOR OF
  let result3 = [];
  for (let key of array) {
    if (!result3.includes(key)) {
      result3.push(key);
    }
  }
  console.log('result for OF duplicate array', result3);
  // METHOD 4 - FILTER
  let result4 = [];
  array.filter((item) => {
    if (!result4.includes(item)) {
      result4.push(item);
    }
  });
  console.log('result for FILTER duplicate array', result4);
  // METHOD 5 - NEW SET
  console.log('result for FILTER duplicate array', [...new Set(array)]);
  // METHOD 5 - REDUCE

  const unique = array.reduce((acc, currentValue) => {
    if (!acc.includes(currentValue)) {
      acc.push(currentValue);
    }
    return acc;
  }, []);
  console.log('result REDUCE duplicate array', unique);
}
