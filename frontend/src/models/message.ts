export interface Message {
  id: number;
  title: string;
  body: string;
  category: string;
  createdAt: string;
}

export interface CreateMessageRequest {
  title: string;
  body: string;
  category: string;
}
