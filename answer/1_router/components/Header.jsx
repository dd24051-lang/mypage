// src/components/Header.jsx（ステップ1：全ページに出すヘッダー）
import { Link } from 'react-router';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Login from './Login';

export default function Header() {
  return (
    <Stack spacing={1} sx={{ alignItems: 'center', my: 3 }}>
      <Typography variant="h4">ふしぎ菓子店</Typography>
      {/* a ではなく Link で移動する。component={Link} で、見た目は MUI のボタンのまま */}
      <Stack direction="row" spacing={1}>
        <Button component={Link} to="/">トップ</Button>
        <Button component={Link} to="/mypage">マイページ</Button>
      </Stack>
      <Login />
    </Stack>
  );
}
