import { promises as fs } from "fs";
import path from "path";
import { Creator, CreatorInput } from "@/types";

const DATA_FILE = path.join(process.cwd(), "data", "creators.json");

interface CreatorsData {
  creators: Record<string, Creator>;
}

async function readData(): Promise<CreatorsData> {
  try {
    const content = await fs.readFile(DATA_FILE, "utf-8");
    return JSON.parse(content);
  } catch {
    return { creators: {} };
  }
}

async function writeData(data: CreatorsData): Promise<void> {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2));
}

export async function getCreators(): Promise<Creator[]> {
  const data = await readData();
  return Object.values(data.creators);
}

export async function getCreatorByUsername(
  username: string
): Promise<Creator | null> {
  const data = await readData();
  return data.creators[username.toLowerCase()] || null;
}

export async function addCreator(input: CreatorInput): Promise<Creator> {
  const data = await readData();
  const username = input.username.toLowerCase();

  if (data.creators[username]) {
    throw new Error("Username already exists");
  }

  const now = new Date().toISOString();
  const creator: Creator = {
    username,
    displayName: input.displayName || username,
    bio: input.bio || "",
    walletAddress: input.walletAddress,
    createdAt: now,
    updatedAt: now,
  };

  data.creators[username] = creator;
  await writeData(data);

  return creator;
}

export async function updateCreator(
  username: string,
  updates: Partial<CreatorInput>
): Promise<Creator> {
  const data = await readData();
  const key = username.toLowerCase();

  if (!data.creators[key]) {
    throw new Error("Creator not found");
  }

  const creator = data.creators[key];
  const updated: Creator = {
    ...creator,
    ...(updates.displayName && { displayName: updates.displayName }),
    ...(updates.bio !== undefined && { bio: updates.bio }),
    updatedAt: new Date().toISOString(),
  };

  data.creators[key] = updated;
  await writeData(data);

  return updated;
}

export async function deleteCreator(username: string): Promise<void> {
  const data = await readData();
  const key = username.toLowerCase();

  if (!data.creators[key]) {
    throw new Error("Creator not found");
  }

  delete data.creators[key];
  await writeData(data);
}
