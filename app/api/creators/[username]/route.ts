import { NextRequest, NextResponse } from "next/server";
import {
  getCreatorByUsername,
  updateCreator,
  deleteCreator,
} from "@/lib/creators";

interface Params {
  params: Promise<{ username: string }>;
}

// GET /api/creators/[username]
export async function GET(request: NextRequest, { params }: Params) {
  try {
    const { username } = await params;
    const creator = await getCreatorByUsername(username);
    if (!creator) {
      return NextResponse.json({ error: "Creator not found" }, { status: 404 });
    }
    return NextResponse.json(creator);
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch creator" },
      { status: 500 }
    );
  }
}

// PUT /api/creators/[username]
export async function PUT(request: NextRequest, { params }: Params) {
  try {
    const { username } = await params;
    const body = await request.json();
    const creator = await updateCreator(username, body);
    return NextResponse.json(creator);
  } catch {
    return NextResponse.json(
      { error: "Failed to update creator" },
      { status: 500 }
    );
  }
}

// DELETE /api/creators/[username]
export async function DELETE(request: NextRequest, { params }: Params) {
  try {
    const { username } = await params;
    await deleteCreator(username);
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Failed to delete creator" },
      { status: 500 }
    );
  }
}
