import { useParams } from 'react-router';
import Typography from '@mui/material/Typography';

export default function UserPage() {
  const { uid } = useParams();
  return <Typography variant="h5">{uid} さんのページ</Typography>;
}