import { NextRequest, NextResponse } from "next/server";
import { getCreators, addCreator } from "@/lib/creators";

// GET /api/creators - List all creators
export async function GET() {
  try {
    const creators = await getCreators();
    return NextResponse.json(creators);
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch creators" },
      { status: 500 }
    );
  }
}

// POST /api/creators - Register new creator
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { username, displayName, bio, walletAddress } = body;

    // Validate required fields
    if (!username || !walletAddress) {
      return NextResponse.json(
        { error: "Username and wallet address are required" },
        { status: 400 }
      );
    }

    // Validate username format (alphanumeric, lowercase, 3-20 chars)
    if (!/^[a-z0-9_]{3,20}$/.test(username)) {
      return NextResponse.json(
        { error: "Username must be 3-20 lowercase alphanumeric characters" },
        { status: 400 }
      );
    }

    const creator = await addCreator({
      username,
      displayName: displayName || username,
      bio: bio || "",
      walletAddress,
    });

    return NextResponse.json(creator, { status: 201 });
  } catch (error) {
    if ((error as Error).message === "Username already exists") {
      return NextResponse.json(
        { error: "Username already taken" },
        { status: 409 }
      );
    }
    return NextResponse.json(
      { error: "Failed to create creator" },
      { status: 500 }
    );
  }
}
