// src/useUser.js（ステップ2：ログインしている人を、どのページからでも取り出せるようにする）
import { useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebase';

// undefined：確かめている途中　null：ログインしていない　それ以外：ログインしている人
export default function useUser() {
  const [user, setUser] = useState(undefined);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => setUser(currentUser));
    return unsubscribe;
  }, []);

  return user;
}
