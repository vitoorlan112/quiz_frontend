import { Container, Button } from 'react-bootstrap';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div style={{ 
      backgroundColor: '#191414',
      minHeight: '100vh',
      color: 'white',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      textAlign: 'center'
    }}>
      <Container>
        <h1 style={{ fontSize: '8rem', fontWeight: 'bold', color: '#1DB954' }}>404</h1>
        <h2 className="mb-4">Halaman Tidak Ditemukan</h2>
        <p className="lead mb-5" style={{ fontSize: '1.25rem' }}>
          Tautan ini menuju ke studio yang kosong. Coba kembali ke koleksi Anda.
        </p>
        <Link href="/albums" passHref>
          <Button variant="warning" size="lg" className="me-3">
            Lihat Koleksi Album
          </Button>
        </Link>
        <Link href="/" passHref>
          <Button variant="outline-light" size="lg">
            Kembali ke Beranda
          </Button>
        </Link>
      </Container>
    </div>
  );
}