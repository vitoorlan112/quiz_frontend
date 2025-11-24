import { Container, Card, Button } from 'react-bootstrap';
import Link from 'next/link';
import { notFound } from 'next/navigation';

type Album = {
  id: number;
  title: string;
  artist: string;
  releaseYear: number;
  createdAt: string;
};

async function getAlbumDetail(id: string): Promise<Album> {
  const apiUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
  
  const res = await fetch(`${apiUrl}/api/albums/${id}`, {
    cache: 'no-store' 
  });
  
  if (!res.ok) {
    if (res.status === 404) {
      notFound(); 
    }
    throw new Error('Failed to fetch album detail');
  }
  return res.json();
}

export default async function AlbumDetailPage({ params }: { params: { id: string } }) {
  const album = await getAlbumDetail(params.id);

  return (
    <Container className="my-5 d-flex justify-content-center">
      <Card bg="dark" text="white" className="shadow-lg border-0" style={{ maxWidth: '800px', width: '100%' }}>
        <Card.Body className="p-5">
          <Card.Title className="display-4 mb-4 text-warning">{album.title}</Card.Title>
          <Card.Subtitle className="text-light mb-4">Oleh: {album.artist}</Card.Subtitle>
          <hr className="border-light opacity-50" />
          
          <div className="mb-4 mt-4">
            <h5 className="text-warning">Tahun Rilis:</h5>
            <p className="lead fw-bold">{album.releaseYear}</p>
          </div>
          <div className="mb-5">
            <h5 className="text-warning">Tanggal Ditambahkan:</h5>
            <p className="lead">{new Date(album.createdAt).toLocaleDateString()}</p>
          </div>

          <Link href="/albums" passHref>
            <Button variant="warning" size="lg" className="me-3">
              &larr; Kembali ke List Album
            </Button>
          </Link>
          <Link href={`/albums/${album.id}/edit`} passHref>
            <Button variant="outline-light" size="lg">
              Edit Album
            </Button>
          </Link>
        </Card.Body>
      </Card>
    </Container>
  );
}