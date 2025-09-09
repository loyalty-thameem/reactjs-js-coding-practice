export function stringProblem() {
  const nameString = 'Welcome to JavaScript';
  //  REVERSE
  // METHOD 1
  function stringReverse(str) {
    return str.split('').reverse().join('');
  }
  console.log('string reverse', stringReverse(nameString));
  // METHOD 2 - SAME POSITION TO REVERSE
  function stringSamePositionReverse(str) {
    return str
      .split(' ')
      .map((item) => item.split('').reverse().join(''))
      .join(' ');
  }
  console.log(
    'string same position reverse',
    stringSamePositionReverse(nameString)
  );
}
