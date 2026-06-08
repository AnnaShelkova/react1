import { useState } from 'react';

// Исходные данные товаров
const initialProducts = [
  { id: 1, name: 'Ноутбук', price: 1200, quantity: 5 },
  { id: 2, name: 'Мышь', price: 25, quantity: 12 },
  { id: 3, name: 'Клавиатура', price: 80, quantity: 0 },
  { id: 4, name: 'Монитор', price: 300, quantity: 2 },
  { id: 5, name: 'Наушники', price: 150, quantity: 1 },
  { id: 6, name: 'Веб-камера', price: 70, quantity: 8 },
  { id: 7, name: 'Коврик для мыши', price: 15, quantity: 0 },
];

const ProductCatalog = () => {
  const [products, setProducts] = useState(initialProducts);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

  const sortedProducts = [...products].sort((a, b) => {
    if (sortConfig.key === null) return 0;
    let aValue = a[sortConfig.key];
    let bValue = b[sortConfig.key];

    if (sortConfig.key === 'name') {
      aValue = aValue.toLowerCase();
      bValue = bValue.toLowerCase();
    }
    if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
    if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
    return 0;
  });

  const requestSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const getRowClass = (quantity) => {
    if (quantity === 0) return 'row-zero';
    if (quantity < 3) return 'row-low';
    return '';
  };

  const totalQuantity = products.reduce((sum, p) => sum + p.quantity, 0);
  const totalValue = products.reduce((sum, p) => sum + p.price * p.quantity, 0);

  return (
    <div className="product-catalog">
      <h3>Каталог товаров</h3>
      <table className="products-table">
        <thead>
          <tr>
            <th onClick={() => requestSort('id')}>№ строки {sortConfig.key === 'id' && (sortConfig.direction === 'asc' ? '↑' : '↓')}</th>
            <th onClick={() => requestSort('name')}>Название {sortConfig.key === 'name' && (sortConfig.direction === 'asc' ? '↑' : '↓')}</th>
            <th onClick={() => requestSort('price')}>Цена {sortConfig.key === 'price' && (sortConfig.direction === 'asc' ? '↑' : '↓')}</th>
            <th onClick={() => requestSort('quantity')}>Количество {sortConfig.key === 'quantity' && (sortConfig.direction === 'asc' ? '↑' : '↓')}</th>
          </tr>
        </thead>
        <tbody>
          {sortedProducts.map((product, idx) => (
            <tr key={product.id} className={getRowClass(product.quantity)}>
              <td>{product.id}</td>
              <td>{product.name}</td>
              <td>{product.price} ₽</td>
              <td>{product.quantity}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="catalog-summary">
        <div>Общее количество товаров: <strong>{totalQuantity}</strong></div>
        <div>Общая стоимость: <strong>{totalValue.toFixed(2)} ₽</strong></div>
      </div>
    </div>
  );
};

export default ProductCatalog;