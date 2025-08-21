export type Message = {
  id: string;
  content: string;
  role: 'user' | 'assistant';
  timestamp: number;
};

export type ChatState = {
  messages: Message[];
  isLoading: boolean;
  error: string | null;
};
