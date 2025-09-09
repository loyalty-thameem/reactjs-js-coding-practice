export function objectProblem() {
  const person = {
    name: 'Ravi',
    age: 25,
  };

  // BASIC - KEYS, VALUES, ENTRIES, FROM ENTRIES, HAS OWN, ASSIGN, SEAL, IS, FREEZE,  GROUPBY,
  // KEY
  console.log('Object keys', Object.keys(person));
  // VALUES
  console.log('Object values', Object.values(person));
  // ENTRIES
  console.log('Object entries', Object.entries(person));
  //FROM ENTRIES
  console.log(
    'Object from entries',
    Object.fromEntries([
      ['gender', 'male'],
      ['marital status', 'unmarried'],
    ])
  );
  //HAS OWN
  console.log('Object from has own', Object.hasOwn(person, 'age'));
  //ASSIGN
  const target = { a: 1 };
  const source = { b: 2 };
  const combined = Object.assign(target, source);
  console.log('Object from assign', combined);
  //SEAL
  const settings = { darkMode: false };
  Object.seal(settings);
  settings.darkMode = true; // allowed
  // settings.newProps = 'text'; // not allowed
  console.log('Object from seal', settings);
  //IS
  console.log('Object from is', Object.is(NaN, NaN));
  console.log('Object from is', Object.is(0, 0));
  console.log('Object from is', Object.is(0, -0));
  console.log('Object from is', Object.is(-0, -0));
  console.log('Object from is', Object.is('Hi', 'Hi'));
  //FREEZE
  Object.freeze(person);
  // person.age = 30; // won't change
  console.log('Object from freeze', person.age);
  //GROUPBY
  const people = [
    { name: 'Alice', age: 21 },
    { name: 'Bhush', age: 21 },
    { name: 'Krish', age: 27 },
    { name: 'Parul', age: 27 },
  ];
  const peopleGroupByAge = Object.groupBy(people, (person) => person.age);
  console.log('Object from group by', peopleGroupByAge);
  //ASSIGN
  const shallowCopyWithoutNullPrototype = Object.assign({}, peopleGroupByAge);
  console.log('Object from assign', shallowCopyWithoutNullPrototype);
  //GROUPBY REDUCE METHOD
  const peopleGroupByAge1 = people.reduce((acc, curValue) => {
    const key = curValue.age;
    acc[key] = acc[key] || [];
    acc[key].push(curValue);
    console.log('key', key);
    return acc;
  }, {});
  console.log('Object from groupby reduce', peopleGroupByAge1);
  //GROUPBY FOR LOOP METHOD
  function groupByForLoop(arr) {
    let result = {};
    for (let i = 0; i < arr.length; i++) {
      const person = arr[i];
      const age = person.age;
      if (!result[age]) {
        result[age] = [];
      }
      result[age].push(person);
    }
    return result;
  }
  console.log('Object from groupby for loop', groupByForLoop(people));
  //GROUPBY FOR EACH METHOD
  function groupByForEach(arr) {
    const groupedByAge = {};
    arr.forEach((item) => {
      const person = item;
      const age = item.age;
      groupedByAge[age] = groupedByAge[age] || [];
      groupedByAge[age].push(person);
    });
    return groupedByAge;
  }
  console.log('Object from groupby forEach', groupByForEach(people));
}
