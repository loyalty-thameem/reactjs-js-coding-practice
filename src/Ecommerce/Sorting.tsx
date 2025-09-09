import { useState } from 'react';

function Sorting() {
  // const [sort, setSort] = useState<string>('');
  const [sort, setSort] = useState<string>('default');
  const products = [
    { id: 1, name: 'Shoes', price: 1200 },
    { id: 2, name: 'T-shirt', price: 800 },
    { id: 3, name: 'Jeans', price: 1500 },
  ];
  // const sortingData = [...products].sort((a, b) => {
  //   if (sort === 'priceASC') return a.price - b.price;
  //   if (sort === 'priceDSC') return b.price - a.price;
  //   if (sort === 'priceAZ')
  //     return a.name.toLowerCase().localeCompare(b.name.toLowerCase());
  //   if (sort === 'priceZA')
  //     return b.name.toLowerCase().localeCompare(a.name.toLowerCase());
  //   return 0;
  // });
  const sortedProducts = () => {
    switch (sort) {
      case 'priceASC':
        return [...products].sort((a, b) => a.price - b.price);
      case 'priceDSC':
        return [...products].sort((a, b) => a.price - b.price);
      case 'priceAZ':
        return [...products].sort((a, b) =>
          a.name.toLowerCase().localeCompare(b.name.toLowerCase())
        );
      case 'priceZA':
        return [...products].sort((a, b) =>
          b.name.toLowerCase().localeCompare(a.name.toLowerCase())
        );
      default:
        return products;
    }
  };
  const sortingData = sortedProducts();
  return (
    <div>
      <select
        value={sort}
        onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
          setSort(e.target.value)
        }
      >
        <option value="priceASC">Price: Low to High</option>
        <option value="priceDSC">Price: High to Low</option>
        <option value="priceAZ">Name: A-Z</option>
        <option value="priceZA">Name: Z-A</option>
      </select>
      {sortingData?.map((item) => (
        <div key={item.id}>
          <p>{`${item.name} - ${item.price}`}</p>
        </div>
      ))}
    </div>
  );
}
export default Sorting;
