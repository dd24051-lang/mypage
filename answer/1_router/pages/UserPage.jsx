// src/pages/UserPage.jsx（ステップ1：URL の :uid の部分を読んでみる）
import { useParams } from 'react-router';
import Typography from '@mui/material/Typography';

export default function UserPage() {
  const { uid } = useParams(); // /users/〇〇 の 〇〇 が入る
  return <Typography variant="h5">{uid} さんのページ</Typography>;
}
