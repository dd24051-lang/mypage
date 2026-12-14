// src/App.jsx（ステップ1：ページを分ける）
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router'; // ★追加
import Header from './components/Header'; // ★追加
import Home from './pages/Home'; // ★追加
import MyPage from './pages/MyPage'; // ★追加
import UserPage from './pages/UserPage'; // ★追加

function App() {
  return (
    // ★BrowserRouter で全体を囲む。これの外では Link が使えない
    <BrowserRouter>
      <div className="App">
        {/* 全ページに出すものは、Routes の外に置く */}
        <Header />
        {/* URL とページの組み合わせ */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/mypage" element={<MyPage />} />
          <Route path="/users/:uid" element={<UserPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
