export const addRemoveElement = () => {
  const array = [1, 2, 3, 4, 5, 6];
  // REMOVE FIRST ELEMENT IN ARRAY
  array.shift();
  console.log('Removed first element an array', array);
  // REMOVE LAST ELEMENT IN ARRAY
  array.pop();
  console.log('Removed last element an array', array);
  // ADD FIRST ELEMENT IN ARRAY
  array.unshift(10);
  console.log('ADD first element an array', array);
  // ADD LAST ELEMENT IN ARRAY
  array.push(20);
  console.log('ADD last element an array', array);
  // REMOVE MIDDLE ELEMENT IN ARRAY
  array.splice(2, 2);
  console.log('ADD last element an array', array);
  // REMOVE ADD ELEMENT IN ARRAY
  array.splice(2, 0, 30, 40);
  console.log('ADD last element an array', array);
  //DYNAMICALLY ADD ELEMENT IN MIDDLE
  const findMiddle = Math.floor(array.length / 2);
  console.log('findMiddle', findMiddle);
  array.splice(findMiddle, 0, 'middle');
  console.log('ADD last element an array', array);
};
