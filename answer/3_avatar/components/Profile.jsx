// src/components/Profile.jsx（ステップ3：アイコンと名前を出す。本人なら変えられる）
import { useEffect, useState } from 'react';
import { doc, onSnapshot, setDoc, serverTimestamp } from 'firebase/firestore';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import AvatarUpload from './AvatarUpload';
import { db } from '../firebase';

export default function Profile({ uid, isMe }) {
  const [profile, setProfile] = useState({});
  const [name, setName] = useState('');

  // users/〇〇 のドキュメントを見張る（まだ無ければ空のまま）
  useEffect(() => {
    const unsubscribe = onSnapshot(doc(db, 'users', uid), (snapshot) => {
      const data = snapshot.data() || {};
      setProfile(data);
      setName(data.name || '');
    });
    return unsubscribe;
  }, [uid]);

  const handleSaveName = async () => {
    if (name.trim() === '') return;
    try {
      await setDoc(doc(db, 'users', uid), { name: name.trim(), updatedAt: serverTimestamp() }, { merge: true });
    } catch (error) {
      alert('保存できませんでした（' + error.code + '）');
    }
  };

  const shownName = profile.name || '名前はまだありません';

  return (
    <Stack direction="row" spacing={3} sx={{ alignItems: 'center' }}>
      {/* photo が無いときは、名前の頭文字を出す */}
      <Avatar src={profile.photo} sx={{ width: 96, height: 96, fontSize: 40 }}>
        {(profile.name || '?').slice(0, 1)}
      </Avatar>
      <Stack spacing={1} sx={{ flex: 1 }}>
        <Typography variant="h6">{shownName}</Typography>
        {/* 本人が見ているときだけ、変えるための部品を出す */}
        {isMe && (
          <>
            <Stack direction="row" spacing={1}>
              <TextField
                size="small"
                label="表示する名前（20字まで）"
                value={name}
                onChange={(e) => setName(e.target.value)}
                slotProps={{ htmlInput: { maxLength: 20 } }}
              />
              <Button variant="outlined" size="small" onClick={handleSaveName}>名前を保存</Button>
            </Stack>
            <div>
              <AvatarUpload uid={uid} />
            </div>
          </>
        )}
      </Stack>
    </Stack>
  );
}
