// src/components/AvatarUpload.jsx（ステップ3：アイコンを選んで、小さくしてから保存する）
import { useState } from 'react';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import Button from '@mui/material/Button';
import { db } from '../firebase';

const SIZE = 256; // アイコンの縦横のピクセル数
const MAX_LENGTH = 200000; // 保存する文字数の上限（ルールと同じ数にする）

// 選んだファイルを、画像として読み込む
function loadImage(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('load-failed'));
    };
    img.src = url;
  });
}

// 中央を正方形に切り抜いて SIZE×SIZE に縮小し、JPEG の文字（data URL）にする
async function toIconDataUrl(file) {
  const img = await loadImage(file);
  const side = Math.min(img.naturalWidth, img.naturalHeight); // 短いほうの辺
  const sx = (img.naturalWidth - side) / 2;
  const sy = (img.naturalHeight - side) / 2;

  const canvas = document.createElement('canvas');
  canvas.width = SIZE;
  canvas.height = SIZE;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#ffffff'; // 透明な部分（PNG）は白にする
  ctx.fillRect(0, 0, SIZE, SIZE);
  ctx.drawImage(img, sx, sy, side, side, 0, 0, SIZE, SIZE);

  // 画質80%で作り、長すぎたら画質を0.1ずつ下げて作り直す
  let quality = 0.8;
  let dataUrl = canvas.toDataURL('image/jpeg', quality);
  while (dataUrl.length > MAX_LENGTH && quality > 0.2) {
    quality -= 0.1;
    dataUrl = canvas.toDataURL('image/jpeg', quality);
  }
  return dataUrl;
}

export default function AvatarUpload({ uid }) {
  const [saving, setSaving] = useState(false);

  const handleChange = async (e) => {
    const file = e.target.files[0];
    e.target.value = ''; // 同じ画像をもう一度選んでも動くようにする
    if (!file) return;
    setSaving(true);
    try {
      const photo = await toIconDataUrl(file);
      // users/自分の uid に photo を保存する。merge: true で、name などは消さない
      await setDoc(doc(db, 'users', uid), { photo: photo, updatedAt: serverTimestamp() }, { merge: true });
    } catch (error) {
      if (error.message === 'load-failed') {
        alert('この画像は読み込めませんでした。JPEG や PNG の画像で試してください');
      } else {
        alert('保存できませんでした（' + error.code + '）');
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    // component="label" にすると、ボタンを押したときにファイルを選ぶ画面が開く
    <Button variant="outlined" size="small" component="label" disabled={saving}>
      {saving ? '保存中…' : 'アイコンを変える'}
      <input type="file" accept="image/*" hidden onChange={handleChange} />
    </Button>
  );
}
