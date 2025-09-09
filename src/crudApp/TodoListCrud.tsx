import { useState } from 'react';

interface TodoListTypes {
  name: string;
  age: number;
  gender: string;
  completed: boolean;
  id: number | null;
}
function TodoListCrud() {
  const [formData, setFormData] = useState<TodoListTypes>({
    name: '',
    age: 0,
    gender: '',
    completed: false,
    id: null,
  });
  const [data, setData] = useState<TodoListTypes[]>([]);
  console.log('checked', formData);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, checked } = e.target;
    console.log('name', name);
    console.log('value', value);
    console.log('checked', checked);
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'completed' ? checked : value,
    }));
  };
  const handleCompleted = (
    e: React.ChangeEvent<HTMLInputElement>,
    id: number
  ) => {
    const { checked } = e.target;
    const updatedItems = data.map((item) =>
      item.id === id ? { ...item, completed: checked } : item
    );
    setData(updatedItems);
  };
  const handleDelete = (id: number) => {
    console.log('handleDelete', id);
    const filteredItems = data.filter((item) => item.id !== id);
    setData(filteredItems);
  };
  const handleEdit = (item: TodoListTypes) => {
    console.log('item', item);

    setFormData({
      name: item.name,
      age: item.age,
      completed: item.completed,
      gender: item.gender,
      id: item.id,
    });
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.age) return;
    if (formData.id) {
      const updatedItems = data.map((item) =>
        item.id === formData.id ? formData : item
      );
      setData(updatedItems);
    } else {
      const newId = Math.random() * 1000;
      setData((prev) => [...prev, { ...formData, id: newId }]);
    }
    setFormData({ name: '', age: 0, gender: '', completed: false, id: null });
  };
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Enter user Name"
          value={formData.name}
          type="text"
          onChange={handleChange}
          name="name"
        />
        <input
          placeholder="Enter user Age"
          value={formData.age}
          type="number"
          onChange={handleChange}
          name="age"
        />
        <label>
          <input
            type="radio"
            value="Male"
            name="gender"
            checked={formData.gender === 'Male'}
            onChange={handleChange}
          />
          Male
        </label>
        <label>
          <input
            type="radio"
            value="Female"
            name="gender"
            checked={formData.gender === 'Female'}
            onChange={handleChange}
          />
          Female
        </label>
        <label>
          <input
            type="radio"
            name="gender"
            value="Other"
            checked={formData.gender === 'Other'}
            onChange={handleChange}
          />
          Other
        </label>
        <label>
          <input
            type="checkbox"
            checked={formData.completed}
            onChange={handleChange}
            name="completed"
          />
          Completed
        </label>
        <button type="submit">{formData.id ? 'Edit' : 'Add'}</button>
      </form>
      <div>
        {data?.map((item) => (
          <div
            key={item.id}
            style={{
              display: 'flex',
              flexDirection: 'row',
              gap: 20,
              textDecoration: item.completed ? 'line-through' : '',
            }}
          >
            <p>{item.name}</p>
            <p>{item.age}</p>
            <p>{item.gender}</p>
            <input
              name="completed"
              type="checkbox"
              checked={item.completed}
              onChange={(e) => handleCompleted(e, Number(item.id))}
            />
            <button
              onClick={() => handleDelete(Number(item.id))}
              disabled={formData.id === item.id ? true : false}
            >
              Delete
            </button>
            <button
              onClick={() => handleEdit(item)}
              disabled={formData.id === item.id ? true : false}
            >
              Edit
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
export default TodoListCrud;
