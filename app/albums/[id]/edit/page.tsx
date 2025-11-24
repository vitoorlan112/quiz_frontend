import { Container } from 'react-bootstrap';
import AlbumForm from '@/components/AlbumForm';
import { notFound } from 'next/navigation';

type Album = {
  id: number;
  title: string;
  artist: string;
  releaseYear: number;
};

async function getAlbum(id: string): Promise<Album> {
    const apiUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
    const res = await fetch(`${apiUrl}/api/albums/${id}`, {
        cache: 'no-store'
    });

    if (!res.ok) {
        if (res.status === 404) {
            notFound();
        }
        throw new Error('Gagal mengambil data album untuk diedit');
    }

    return res.json();
}

export default async function EditAlbumPage({ params }: { params: { id: string } }) {
  const album = await getAlbum(params.id);

  return (
    <Container className="my-5 d-flex justify-content-center">
      <div style={{ maxWidth: '600px', width: '100%' }}>
        <h1 className="text-white mb-4 text-center">Edit Album: {album.title}</h1>
    
        <AlbumForm initialData={album} isEdit={true} />
      </div>
    </Container>
  );
}