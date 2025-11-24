import { Container } from 'react-bootstrap';
import AlbumForm from '@/components/AlbumForm';

export default function NewAlbumPage() {
  return (
    <Container className="my-5 d-flex justify-content-center">
      <div style={{ maxWidth: '600px', width: '100%' }}>
        <h1 className="text-white mb-4 text-center">Formulir Album Baru</h1>
        
        <AlbumForm isEdit={false} />
      </div>
    </Container>
  );
}