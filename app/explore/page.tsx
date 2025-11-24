import { Container, Row, Col, Card, Alert, Button } from 'react-bootstrap';
import Link from 'next/link';


type AlbumAPI = {
  idAlbum: string;
  strAlbum: string;
  strArtist: string;
  intYearReleased: string;
  strAlbumThumb: string | null;
  idArtist: string;
}


async function fetchExploreData(): Promise<AlbumAPI[]> {

  const ARTIST_ID = "111234";
  const res = await fetch(`https://theaudiodb.com/api/v1/json/2/album.php?i=${ARTIST_ID}`, {
    
    next: { revalidate: 3600 }
  });
  
  if (!res.ok) {
   
    return []; 
  }
  
  const data = await res.json();

  return data.album ? (data.album as AlbumAPI[]).slice(0, 5) : [];
}

export default async function ExplorePage() {
  let albums: AlbumAPI[] = [];
  let error: string | null = null;
  
  try {
    albums = await fetchExploreData();
  } catch (err) {
    error = (err as Error).message;
  }

  return (
    <Container className="my-5">
      <Link href="/" passHref>
        <Button variant="outline-light" className="mb-4">&larr; Kembali ke Home</Button>
      </Link>
      <h1 className="text-white mb-4">🌐 Eksplor Album Populer</h1>
      <p className="text-muted mb-5">Data album teratas (The Beatles) diambil dari TheAudioDB.</p>
      
      {error && <Alert variant="danger">Gagal memuat data dari API eksternal: {error}</Alert>}
      
      <Row>
        {albums.length > 0 ? (
          albums.map((album) => (
            <Col xs={12} md={6} lg={4} key={album.idAlbum} className="mb-4">
              <Card bg="secondary" text="white" className="h-100 shadow border-0">
                <Card.Img 
                  variant="top" 
                  src={album.strAlbumThumb || `https://placehold.co/400x400/1DB954/white?text=${album.strAlbum}`} 
                  alt={album.strAlbum} 
                  style={{ height: '300px', objectFit: 'cover' }}
                  
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = `https://placehold.co/400x400/1DB954/white?text=${album.strAlbum}`;
                  }}
                />
                <Card.Body>
                  <Card.Title className='text-warning'>{album.strAlbum}</Card.Title>
                  <Card.Subtitle className="mb-2 text-white opacity-75">{album.strArtist}</Card.Subtitle>
                  <Card.Text>
                    Tahun Rilis: {album.intYearReleased || 'N/A'}
                  </Card.Text>
                  <Button variant="outline-warning" size="sm" 
                    href={`https://www.theaudiodb.com/artist/${album.idArtist}`} 
                    target="_blank" rel="noopener noreferrer">
                    Lihat Artis
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))
        ) : !error && (
          <Col><Alert variant="info" className="text-center bg-dark text-white border-warning">Tidak ada data album yang ditemukan dari API.</Alert></Col>
        )}
      </Row>
    </Container>
  );
}