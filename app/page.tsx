import { Container, Card, Button } from 'react-bootstrap';
import Link from 'next/link';

export default function Home() {
  const name = "Vito Orlando";
  const nim = "535240154";
  const topic = "Music Collection App (Koleksi Album dan Artis)";

  return (
    <Container className="my-5 d-flex justify-content-center">
      <Card bg="dark" text="white" className="shadow-lg border-0" style={{ maxWidth: '800px', width: '100%' }}>
        <Card.Body className="p-5">
          <Card.Title className="display-4 mb-4 text-warning">🎵 Project Next.js UAS</Card.Title>
          <Card.Subtitle className="text-muted mb-4">Music Collection App</Card.Subtitle>
          <hr className="border-light opacity-50" />
          
          <div className="mb-4 mt-5">
            <h5 className="text-light">Nama:</h5>
            <p className="lead fw-bold">{name}</p>
          </div>

          <div className="mb-4">
            <h5 className="text-light">NIM:</h5>
            <p className="lead fw-bold">{nim}</p>
          </div>

          <div className="mb-5">
            <h5 className="text-light">Topik Proyek:</h5>
            <p className="lead fst-italic text-warning">{topic}</p>
          </div>

          <div className="d-grid gap-3 d-sm-flex">
            <Link href="/albums" passHref>
              <Button variant="warning" size="lg">
                Koleksi Album (CRUD)
              </Button>
            </Link>
            <Link href="/explore" passHref>
              <Button variant="outline-light" size="lg">
                Eksplor API Musik
              </Button>
            </Link>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
}