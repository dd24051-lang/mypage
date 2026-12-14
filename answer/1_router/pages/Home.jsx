// src/pages/Home.jsx（ステップ1：トップページ）
// いままで App.jsx に並べていたものを、ここに移す
import ProductList from '../components/ProductList';
import Reviews from '../components/Reviews';

export default function Home() {
  return (
    <>
      <ProductList />
      <Reviews />
    </>
  );
}
