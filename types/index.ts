export interface Creator {
  username: string;
  displayName: string;
  bio: string;
  walletAddress: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreatorInput {
  username: string;
  displayName?: string;
  bio?: string;
  walletAddress: string;
}
