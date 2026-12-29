export interface Book {
      id: number;
      title: string;
      author: string;
      lastPage: number;
}

export type NewBook = Omit<Book, "id">;
