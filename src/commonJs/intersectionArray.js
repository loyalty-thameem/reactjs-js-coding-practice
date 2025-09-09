export function intersectionArray() {
  // FIND INTERSECTION OF TWO ARRAYS
  const a = [1, 2, 3, 4];
  const b = [3, 4, 5, 6];
  const intersectionArray = a.filter((i) => b.includes(i));
  console.log('Finding intersection array', intersectionArray);
  // METHOD 2 - REDUCE
  const intersectionArray2 = a.reduce((acc, curValue) => {
    if (b.includes(curValue)) {
      acc.push(curValue);
    }
    return acc;
  }, []);
  console.log('Finding intersection array reduce', intersectionArray2);
  // METHOD 3 - FOR LOOP
  let result = [];
  for (let i = 0; i < a.length; i++) {
    if (b.includes(a[i])) result.push(a[i]);
  }
  console.log('Finding intersection array for loop', result);
}
