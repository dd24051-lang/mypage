// src/pages/UserPage.jsx（ステップ2：ほかの人の投稿を出す）
import { useParams } from 'react-router';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import UserReviews from '../components/UserReviews';
import useUser from '../useUser';

export default function UserPage() {
  const { uid } = useParams(); // /users/〇〇 の 〇〇
  const user = useUser();
  const isMe = user?.uid === uid; // ログイン中の uid と、ページの uid を比べる

  return (
    <Stack spacing={3} sx={{ maxWidth: 640, mx: 'auto', textAlign: 'left' }}>
      <Typography variant="h5">{isMe ? 'マイページ' : 'この人の投稿'}</Typography>
      <UserReviews uid={uid} isMe={isMe} />
    </Stack>
  );
}
