import './App.css';
import Typography from '@mui/material/Typography';
import Login from './components/Login';
import ProductList from './components/ProductList';
import Reviews from './components/Reviews';
import { BrowserRouter, Routes, Route } from "react-router";
import Header from "./components/Header";
import Home from "./pages/Home";
import MyPage from "./pages/MyPage";
import UserPage from "./pages/UserPage";

function App() {
  return (
    <div className="App">
      <Typography variant="h4" sx={{ my: 3 }}>ふしぎ菓子店</Typography>
      <Login />
      <ProductList />
      <Reviews />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/mypage" element={<MyPage />} />
          <Route path="/users/:uid" element={<UserPage />} />
        </Routes>
    </BrowserRouter>
  );
}