// src/pages/UserPage.jsx（ステップ3：アイコンと名前を足す）
import { useParams } from 'react-router';
import Stack from '@mui/material/Stack';
import Profile from '../components/Profile'; // ★追加
import UserReviews from '../components/UserReviews';
import useUser from '../useUser';

export default function UserPage() {
  const { uid } = useParams(); // /users/〇〇 の 〇〇
  const user = useUser();
  const isMe = user?.uid === uid; // ログイン中の uid と、ページの uid を比べる

  return (
    <Stack spacing={3} sx={{ maxWidth: 640, mx: 'auto', textAlign: 'left' }}>
      <Profile uid={uid} isMe={isMe} /> {/* ★追加 */}
      <UserReviews uid={uid} isMe={isMe} />
    </Stack>
  );
}
