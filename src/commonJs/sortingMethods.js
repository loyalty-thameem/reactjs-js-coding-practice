export function sortingMethods() {
  // NUMBER SORTING
  const array = [1, 2, 3, 4, 5];
  const sorting = array.sort((a, b) => b - a);
  console.log('number sorting', sorting);
  // STRING SORTING
  const fruits = ['banana', 'apple', 'cherry'];
  fruits.sort();
  console.log('string sorting', fruits);
  fruits.reverse(); // fruits.sort().reverse();
  console.log('string reverse sorting', fruits);
  const mixedCase = ['Banana', 'apple', 'Cherry'];
  mixedCase.sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()));
  console.log('mixed case sorting', mixedCase);
  // SORTING BY DATE
  const dates = [
    new Date('2023-01-01'),
    new Date('2022-12-31'),
    new Date('2023-06-15'),
  ];
  dates.sort((a, b) => a - b); //Ascending date
  console.log('dates sorting', dates);
  // SORTING OBJECTS BY PROPERTY
  const items = [
    { name: 'Item A', price: 30 },
    { name: 'Item B', price: 10 },
    { name: 'Item C', price: 20 },
  ];
  items.sort((a, b) => b.price - a.price);
  console.log('object price sorting', items);
  items.sort((a, b) =>
    a.name.toLowerCase().localeCompare(b.name.toLowerCase())
  );
  console.log('object name sorting', items);
  // SORTING BY LENGTH
  const words = ['apple', 'banana', 'kiwi'];
  words.sort((a,b)=>a.length-b.length);
  console.log("string length sorting",words);
  
}
