import { api } from "./Api";

interface Comment {
  userId: number;
  bookId: number;
  text: string;
}

class CommentService {
  async addComment(data: Comment) {
    await api.post<Comment>("/comments", { body: data });
  }
}

export const commentService = new CommentService();
