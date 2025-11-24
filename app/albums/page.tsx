import { Container, Card, Button, Table, Alert } from "react-bootstrap";
import Link from "next/link";
import DeleteAlbumButton from "@/components/DeleteAlbumButton";
import { Suspense } from 'react';

type Album = {
  id: number;
  title: string;
  artist: string;
  releaseYear: number;
  createdAt: string;
};

async function getAlbums(): Promise<Album[]> {
  const apiUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
  
  const res = await fetch(`${apiUrl}/api/albums`, {
    cache: "no-store",
  });

  if (!res.ok) {
    console.error("Failed to fetch albums:", res.statusText);
    return [];
  }

  return res.json();
}

async function AlbumList() {
  const albums = await getAlbums();

  if (albums.length === 0) {
    return (
      <Alert variant="info" className="text-center bg-dark text-white border-warning">
        <h4 className="alert-heading text-warning">Koleksi Anda Kosong!</h4>
        <p>Silakan tambahkan album baru untuk memulai.</p>
        <hr />
        <Link href="/albums/new" passHref>
          <Button variant="warning">Tambah Album Sekarang</Button>
        </Link>
      </Alert>
    );
  }

  return (
    <Table striped bordered hover variant="dark" responsive>
      <thead>
        <tr className="text-warning">
          <th>ID</th>
          <th>Judul Album</th>
          <th>Artis</th>
          <th>Tahun</th>
          <th>Aksi</th>
        </tr>
      </thead>
      <tbody>
        {albums.map((album) => (
          <tr key={album.id}>
            <td>{album.id}</td>
            <td>
              <Link href={`/albums/${album.id}`} className="text-white text-decoration-none fw-bold">
                {album.title}
              </Link>
            </td>
            <td>{album.artist}</td>
            <td>{album.releaseYear}</td>
            <td className="d-flex gap-2">
              <Link href={`/albums/${album.id}/edit`} passHref>
                <Button variant="warning" size="sm">
                  Edit
                </Button>
              </Link>
              <DeleteAlbumButton albumId={album.id} />
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}

export default function AlbumsPage() {
  return (
    <Container className="my-5">
      <Card bg="dark" text="white" className="shadow-lg border-0 p-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1 className="text-white">Koleksi Album Saya</h1>
          <Link href="/albums/new" passHref>
            <Button variant="warning">
              + Tambah Album
            </Button>
          </Link>
        </div>
        
        <Suspense fallback={<p className="text-info text-center">Memuat Album...</p>}>
            <AlbumList />
        </Suspense>

      </Card>
      <Link href="/" passHref>
        <Button variant="outline-light" className="mt-4">
          &larr; Kembali ke Home
        </Button>
      </Link>
    </Container>
  );
}