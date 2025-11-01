
export interface Song {
  title: string;
  artist: string;
  firstLetter: string;
  lastLetter: string;
  youtubeId: string;
}

export enum GameStatus {
  Start,
  Playing,
  GameOver,
}

export enum Turn {
  User = 'user',
  AI = 'ai',
}