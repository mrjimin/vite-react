import { Routes, Route } from 'react-router-dom';
import MainPage from './pages/MainPage';
import DeafultPage from './pages/DeafultPage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<DeafultPage/>} />
      <Route path="/main" element={<MainPage/>} />
    </Routes>
  )
}