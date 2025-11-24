import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const albums = await prisma.album.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(albums, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to fetch albums" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const { title, artist, releaseYear } = await request.json();

    if (!title || !artist || !releaseYear) {
      return NextResponse.json(
        { message: "Missing required fields" },
        { status: 400 }
      );
    }

    const newAlbum = await prisma.album.create({
      data: {
        title: String(title),
        artist: String(artist),
        releaseYear: parseInt(releaseYear),
      },
    });

    return NextResponse.json(newAlbum, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to create album" },
      { status: 500 }
    );
  }
}