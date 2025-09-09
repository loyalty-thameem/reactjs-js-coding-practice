import { useState } from 'react';
interface FormDataTypes {
  name: string;
  email: string;
  id: number | null;
}
function NameAndEmailCrud() {
  const [formData, setFormData] = useState<FormDataTypes>({
    name: '',
    email: '',
    id: null,
  });
  const [data, setData] = useState<FormDataTypes[]>([]);
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value, name } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const handleDelete = (id: number) => {
    const filtered = data.filter((item) => item.id !== id);
    setData(filtered);
  };
  const handleEdit = (item: FormDataTypes) => {
    setFormData(item);
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim()) return;
    if (formData.id) {
      const updatedItems = data.map((item) =>
        item.id === formData.id ? formData : item
      );
      setData(updatedItems);
    } else {
      const newId = Math.random() * 1000;
      setData((prev) => [...prev, { ...formData, id: newId }]);
    }
    setFormData({
      name: '',
      email: '',
      id: null,
    });
  };
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Enter Your Name"
          value={formData.name}
          onChange={handleChange}
          name="name"
        />
        <input
          placeholder="Enter Your Name"
          value={formData.email}
          onChange={handleChange}
          type="email"
          name="email"
        />
        <button type="submit">Add</button>
      </form>
      <div>
        {data.map((item) => (
          <div key={item.id}>
            <p>{item.name}</p>
            <p>{item.email}</p>
            <button
              onClick={() => handleEdit(item)}
              disabled={formData.id === item.id ? true : false}
            >
              Edit
            </button>
            <button
              onClick={() => handleDelete(Number(item.id))}
              disabled={formData.id === item.id ? true : false}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
export default NameAndEmailCrud;
