export function flattenedArray() {
  // METHOD 1 - FLAT
  const nestedArray = [1, [2, [3, [4]]]];
  const removedNestedArray = nestedArray.flat(Infinity);
  console.log('removed Nested Array', removedNestedArray);
  // METHOD 2 - RECURSIVE FUNCTION REDUCE
  function flattenArray(arr) {
    return arr.reduce((acc, curValue) => {
      return Array.isArray(curValue)
        ? acc.concat(flattenArray(curValue))
        : acc.concat(curValue);
    }, []);
  }
  console.log('removed nested array by reduce', flattenArray(nestedArray));
  // METHOD 2.1 - RECURSIVE FUNCTION REDUCE
  function flattenArray2(arr) {
    return arr.reduce(
      (acc, curValue) =>
        Array.isArray(curValue)
          ? acc.concat(flattenArray2(curValue))
          : acc.concat(curValue),
      []
    );
  }
  console.log('removed nested array by reduce 2', flattenArray2(nestedArray));

  // METHOD 3 - FOR LOOP
  function flattenArrayLoop(arr) {
    let result = [];
    for (let i = 0; i < arr.length; i++) {
      if (Array.isArray(arr[i])) {
        result = result.concat(flattenArrayLoop(arr[i])); // Recursive
      } else {
        result.push(arr[i]);
      }
    }
    return result;
  }
  console.log(
    'removed nested array by reduce 3',
    flattenArrayLoop(nestedArray)
  );
}
