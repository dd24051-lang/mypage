// src/pages/MyPage.jsx（ステップ3：アイコンと名前を足す）
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Profile from '../components/Profile'; // ★追加
import UserReviews from '../components/UserReviews';
import useUser from '../useUser';

export default function MyPage() {
  const user = useUser();

  if (user === undefined) return null; // ログインを確かめている途中
  if (user === null) {
    return <Typography color="text.secondary">ログインすると、マイページが見られます</Typography>;
  }

  return (
    <Stack spacing={3} sx={{ maxWidth: 640, mx: 'auto', textAlign: 'left' }}>
      <Profile uid={user.uid} isMe={true} /> {/* ★追加 */}
      <UserReviews uid={user.uid} isMe={true} />
    </Stack>
  );
}
