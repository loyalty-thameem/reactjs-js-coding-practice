import { useState } from 'react';
const dummyData = [
  { id: 1, name: 'Silk Sampoo' },
  { id: 2, name: 'Karthika Sampoo' },
  { id: 3, name: 'Amu Sampoo' },
];
function SimpleSearchFilter() {
  const [query, setQuery] = useState<string>('');
  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
  };
  const filteredSearchData = dummyData.filter(
    (item) => item.name.toLowerCase().includes(query.toLocaleLowerCase())
    // item.name.toLowerCase().startsWith(query.toLocaleLowerCase())
  );

  return (
    <div>
      <input placeholder="Search..." value={query} onChange={handleSearch} />
      {filteredSearchData?.map((item: any) => (
        <div key={item.id}>
          <p>{item.name}</p>
        </div>
      ))}
    </div>
  );
}
export default SimpleSearchFilter;
