// src/components/UserReviews.jsx（ステップ2：1人分の投稿だけを並べる）
import { useEffect, useState } from 'react';
import { collection, onSnapshot, query, where, orderBy, doc, deleteDoc } from 'firebase/firestore';
import Stack from '@mui/material/Stack';
import Paper from '@mui/material/Paper';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { db } from '../firebase';

// uid：だれの投稿を出すか　isMe：本人が見ているか（本人なら削除ボタンを出す）
export default function UserReviews({ uid, isMe }) {
  const [reviews, setReviews] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    // where で uid が同じ投稿だけにしぼり、orderBy で新しい順に並べる
    const q = query(
      collection(db, 'reviews'),
      where('uid', '==', uid),
      orderBy('createdAt', 'desc')
    );
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        setError('');
        setReviews(snapshot.docs.map((d) => ({ id: d.id, ...d.data({ serverTimestamps: 'estimate' }) })));
      },
      (err) => {
        // 初めて動かすと「The query requires an index」になる。
        // 開発者ツールのコンソールに出るリンクを開いて、インデックスを作成する
        console.error(err);
        setError('投稿を読み込めませんでした（' + err.code + '）');
      }
    );
    return unsubscribe;
  }, [uid]);

  const handleDelete = async (id) => {
    try {
      await deleteDoc(doc(db, 'reviews', id));
    } catch (err) {
      alert('消せませんでした（' + err.code + '）');
    }
  };

  if (error) return <Typography color="error">{error}</Typography>;

  // 0件のときも、何もない画面にしない
  if (reviews.length === 0) {
    return (
      <Typography color="text.secondary">
        {isMe ? 'まだ投稿がありません。トップページから書いてみよう' : 'まだ投稿がありません'}
      </Typography>
    );
  }

  return (
    <Stack spacing={2}>
      <Typography variant="subtitle1">投稿 {reviews.length}件</Typography>
      {reviews.map((review) => (
        <Paper key={review.id} variant="outlined" sx={{ p: 2 }}>
          <Typography>{review.text}</Typography>
          <Typography variant="caption" color="text.secondary">
            {review.createdAt?.toDate().toLocaleString('ja-JP')}
          </Typography>
          {isMe && (
            <Button size="small" color="error" onClick={() => handleDelete(review.id)}>
              削除
            </Button>
          )}
        </Paper>
      ))}
    </Stack>
  );
}
