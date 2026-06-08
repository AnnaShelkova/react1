import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import DateComponent from './components/DateComponent';
import StocksTable from './components/StockTable';
import Chessboard from './components/Chessboard';
import Clock from './components/Clock';
import JobSection from './components/JobSection';
import EmailForm from './components/EmailForm';
import ProductCatalog from './components/ProductCatalog';
import ToDoList from './components/ToDoList';
import ContactForm from './components/ContactForm';

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="lab-container">
      {/* Лабораторная работа №1 */}
      <div className="intro-title">Лабораторная работа №1</div>
      <div className="section-title">Задание 1</div>
      <div className="date-demo-block"><DateComponent /></div>
      <div className="section-title">Задание 2</div>
      <StocksTable />
      <div className="section-title">Задание 3</div>
      <Chessboard />

      {/* Лабораторная работа №2 */}
      <div className="intro-title" style={{ marginTop: '3rem' }}>Лабораторная работа №2</div>
      <div className="section-title">Задание 1: Часы с часовым поясом</div>
      <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
        <Clock format="24" timezone="+3:00" />
        <Clock format="12" timezone="-4:00" />
        <Clock format="24" />
        <Clock format="12" timezone="+5:30" />
      </div>
      <div className="section-title">Задание 2: Меню профессий</div>
      <JobSection />

      {/* Лабораторная работа №3 */}
      <div className="intro-title" style={{ marginTop: '3rem' }}>Лабораторная работа №3</div>
      <div className="section-title">Задание 1: Форма с валидацией email</div>
      <EmailForm />
      <div className="section-title">Задание 2: Каталог товаров с сортировкой</div>
      <ProductCatalog />

      {/* Лабораторная работа №4 */}
      <div className="intro-title" style={{ marginTop: '3rem' }}>Лабораторная работа №4</div>
      <div className="section-title">Задание 1 и 2: ToDoList с фильтрацией и Submit</div>
      <ToDoList />

      {/* Лабораторная работа №5 */}
      <div className="intro-title" style={{ marginTop: '3rem' }}>Лабораторная работа №5</div>
      <div className="section-title">Задание: ContactForm с таблицей отправленных данных</div>
      <ContactForm />
    </div>
  );
}

export default App
