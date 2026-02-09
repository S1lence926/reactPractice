import { useState } from "react";
import "./App.css"; 
export default function App() {
  const [text, setText] = useState("");
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({
    title: "",
    price: "",
    category: "food",
  });
  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState("");

  const visible = products.filter((p) =>
    p.title.toLowerCase().includes(query.toLowerCase())
  );

  const sorted = visible.slice().sort((a, b) => a.price - b.price);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const addProduct = () => {
    const title = form.title.trim();
    const price = Number(form.price);

    if (!title) return;
    if (Number.isNaN(price) || price <= 0) return;

    const newProduct = {
      id: Date.now(),
      title,
      price,
      category: form.category,
    };
    setProducts([...products, newProduct]);
    setForm({ ...form, title: "", price: "" });
  };

  const addItem = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setItems([...items, trimmed]);
    setText("");
  };

  const removeItem = (index) => {
    setItems(items.filter((_, i) => i !== index));
  };

  return (
    <div className="container">
      <div className="card">
        <h2>SmartList v1 (строки)</h2>
        <div className="input-group">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Напиши элемент..."
          />
          <button onClick={addItem}>Добавить</button>
        </div>
        <p className="hint">Сейчас в input: {text}</p>
        <ul className="list">
          {items.map((item, i) => (
            <li key={i} className="list-item">
              <span>{item}</span>
              <button className="btn-delete" onClick={() => removeItem(i)}>✕</button>
            </li>
          ))}
        </ul>
      </div>
      <div className="card">
        <h2>SmartShop v1 (products)</h2>
        
        <div className="form">
          <input
            name="title"
            placeholder="Название товара"
            value={form.title}
            onChange={onChange}
          />
          <input
            name="price"
            type="number"
            placeholder="Цена"
            value={form.price}
            onChange={onChange}
          />
          <select name="category" value={form.category} onChange={onChange}>
            <option value="food">Еда</option>
            <option value="tech">Техника</option>
            <option value="other">Прочее</option>
          </select>
          <button className="btn-add" onClick={addProduct}>Добавить товар</button>
        </div>

        <hr />

        <div className="search-section">
          <input
            className="search-input"
            placeholder="Поиск по названию..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <div className="stats">
            <span>Всего: {products.length}</span>
            <span>Найдено: {sorted.length}</span>
          </div>
        </div>

        <div className="product-list">
          {sorted.map((p) => (
            <div key={p.id} className="product-item">
              <div className="product-info">
                <strong>{p.title}</strong>
                <span className="category-badge">{p.category}</span>
              </div>
              <span className="price-tag">{p.price} ₸</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}