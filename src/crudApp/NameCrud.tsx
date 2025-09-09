import { useState } from 'react';

interface NameListTypes {
  name: string;
  id: number;
}
function NameCrud() {
  const [name, setName] = useState('');
  const [nameList, setNameList] = useState<NameListTypes[]>([]);
  const [edit, setEdit] = useState<number | null>(null);
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value;
    setName(inputValue);
  };
  const handleDelete = (id: number) => {
    const filteredItem = nameList.filter((item) => item.id !== id);
    setNameList(filteredItem);
  };
  const handleEdit = (item: NameListTypes) => {
    setEdit(item.id);
    setName(item.name);
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    if (edit) {
      const updatedItems = nameList.map(
        (item) => (item.id === edit ? { id: edit, name } : item)
        // item.id === edit ? { ...item, name } : item
      );
      setNameList(updatedItems);
    } else {
      const id = Date.now();
      setNameList((prev) => [...prev, { id, name }]);
    }
    setName('');
    setEdit(null);
  };
  return (
    <div>
      <h5>Name Crud</h5>
      <form onSubmit={handleSubmit}>
        <input
          value={name}
          placeholder="Enter your name"
          type="text"
          onChange={handleChange}
        />
        <button type="submit">{edit ? 'Edit' : 'Add'}</button>
      </form>
      {nameList.map((item: NameListTypes) => (
        <div key={item.id}>
          <p>{item.name}</p>
          <button
            onClick={() => handleEdit(item)}
            disabled={edit === item.id ? true : false}
          >
            Edit
          </button>
          <button
            onClick={() => handleDelete(item.id)}
            disabled={edit === item.id ? true : false}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default NameCrud;
