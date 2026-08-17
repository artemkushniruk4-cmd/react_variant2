import React, { useState } from 'react';

const INITIAL_CARS = [
  {
    id: 1,
    title: 'Model S',
    brand: 'Tesla',
    year: 2022,
    engine: 'Електро',
    price: 75000,
    color: 'Чорний',
    description: 'Електричний седан із високою автономністю.'
  },
  {
    id: 2,
    title: 'Civic',
    brand: 'Honda',
    year: 2020,
    engine: '2.0 л',
    price: 22000,
    color: 'Білий',
    description: 'Надійний та економічний міський седан.'
  }
];

export default function CarCatalog() {
  const [cars, setCars] = useState(INITIAL_CARS);

  // Стейт для фільтрів
  const [filters, setFilters] = useState({
    brand: '',
    year: '',
    color: '',
    engine: '',
    maxPrice: ''
  });

  // Стейт для додавання/редагування
  const [editingCar, setEditingCar] = useState(null);
  const [formData, setFormData] = useState({
    title: '', brand: '', year: '', engine: '', price: '', color: '', description: ''
  });

  // Обробка зміни фільтрів
  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  // Фільтрація списку
  const filteredCars = cars.filter(car => {
    return (
      (!filters.brand || car.brand.toLowerCase().includes(filters.brand.toLowerCase())) &&
      (!filters.year || car.year.toString() === filters.year) &&
      (!filters.color || car.color.toLowerCase().includes(filters.color.toLowerCase())) &&
      (!filters.engine || car.engine.toLowerCase().includes(filters.engine.toLowerCase())) &&
      (!filters.maxPrice || car.price <= Number(filters.maxPrice))
    );
  });

  // Збереження (Додавання / Редагування)
  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingCar) {
      setCars(cars.map(c => c.id === editingCar.id ? { ...formData, id: c.id, year: Number(formData.year), price: Number(formData.price) } : c));
      setEditingCar(null);
    } else {
      setCars([...cars, { ...formData, id: Date.now(), year: Number(formData.year), price: Number(formData.price) }]);
    }
    setFormData({ title: '', brand: '', year: '', engine: '', price: '', color: '', description: '' });
  };

  // Редагування
  const startEdit = (car) => {
    setEditingCar(car);
    setFormData(car);
  };

  // Видалення
  const deleteCar = (id) => {
    setCars(cars.filter(car => car.id !== id));
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Автомобільний каталог</h1>

      {/* Панель фільтрів */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
        <input name="brand" placeholder="Виробник" onChange={handleFilterChange} />
        <input name="year" placeholder="Рік" type="number" onChange={handleFilterChange} />
        <input name="color" placeholder="Колір" onChange={handleFilterChange} />
        <input name="engine" placeholder="Об'єм" onChange={handleFilterChange} />
        <input name="maxPrice" placeholder="Макс. ціна ($)" type="number" onChange={handleFilterChange} />
      </div>

      {/* Форма додавання/редагування */}
      <form onSubmit={handleSubmit} style={{ border: '1px solid #ccc', padding: '15px', marginBottom: '20px' }}>
        <h3>{editingCar ? 'Редагувати автомобіль' : 'Додати новий автомобіль'}</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
          <input required placeholder="Назва" value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} />
          <input required placeholder="Виробник" value={formData.brand} onChange={e => setFormData({ ...formData, brand: e.target.value })} />
          <input required type="number" placeholder="Рік випуску" value={formData.year} onChange={e => setFormData({ ...formData, year: e.target.value })} />
          <input required placeholder="Об'єм двигуна" value={formData.engine} onChange={e => setFormData({ ...formData, engine: e.target.value })} />
          <input required type="number" placeholder="Ціна ($)" value={formData.price} onChange={e => setFormData({ ...formData, price: e.target.value })} />
          <input required placeholder="Колір" value={formData.color} onChange={e => setFormData({ ...formData, color: e.target.value })} />
        </div>
        <textarea required placeholder="Опис" value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} style={{ width: '100%', marginTop: '10px' }} />
        <button type="submit" style={{ marginTop: '10px' }}>{editingCar ? 'Зберегти зміни' : 'Додати'}</button>
        {editingCar && <button type="button" onClick={() => { setEditingCar(null); setFormData({ title: '', brand: '', year: '', engine: '', price: '', color: '', description: '' }); }} style={{ marginLeft: '10px' }}>Скасувати</button>}
      </form>

      {/* Список авто */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '15px' }}>
        {filteredCars.map(car => (
          <div key={car.id} style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '15px' }}>
            <h3>{car.brand} {car.title}</h3>
            <p><strong>Рік:</strong> {car.year}</p>
            <p><strong>Об'єм:</strong> {car.engine}</p>
            <p><strong>Колір:</strong> {car.color}</p>
            <p><strong>Ціна:</strong> ${car.price}</p>
            <p>{car.description}</p>
            <button onClick={() => startEdit(car)}>Редагувати</button>
            <button onClick={() => deleteCar(car.id)} style={{ marginLeft: '10px', color: 'red' }}>Видалити</button>
          </div>
        ))}
      </div>
    </div>
  );
}