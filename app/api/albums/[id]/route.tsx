import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const albumId = parseInt(params.id);
    const album = await prisma.album.findUnique({
      where: { id: albumId },
    });

    if (!album) {
      return NextResponse.json({ message: "Album not found" }, { status: 404 });
    }

    return NextResponse.json(album, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const albumId = parseInt(params.id);
    const { title, artist, releaseYear } = await request.json();

    const updatedAlbum = await prisma.album.update({
      where: { id: albumId },
      data: {
        title: String(title),
        artist: String(artist),
        releaseYear: parseInt(releaseYear),
      },
    });

    return NextResponse.json(updatedAlbum, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to update album or album not found" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const albumId = parseInt(params.id);

    await prisma.album.delete({
      where: { id: albumId },
    });

    return new NextResponse(null, { status: 204 });
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to delete album or album not found" },
      { status: 500 }
    );
  }
}