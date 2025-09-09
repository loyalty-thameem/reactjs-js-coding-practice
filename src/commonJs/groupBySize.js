export function groupBySize() {
  const arr = [1, 2, 3, 4, 5];
  //METHOD 1 - REDUCE
  function groupBySize1(array, size) {
    return array.reduce((acc, curValue, index) => {
      if (index % size === 0) {
        // if (index % 2 === 0) {
        acc.push([curValue]);
      } else {
        acc[acc.length - 1].push(curValue);
      }
      return acc;
    }, []);
  }
  // console.log('Group By Size using Reduce', groupBySize1(arr)); //MANUAL
  console.log('Group By Size using Reduce', groupBySize1(arr, 3)); //DYNAMIC SIZE
  //METHOD 2 - FOR LOOP
  function groupBySize2(array, size) {
    let result = [];
    for (let i = 0; i < array.length; i += size) {
      result.push(array.slice(i, i + size));
    }
    return result;
  }
  console.log('Group By Size using for loop', groupBySize2(arr, 2)); //DYNAMIC SIZE

  //METHOD 3 - FOR EACH
}
