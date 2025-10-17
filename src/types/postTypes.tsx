export type Post = {
  id: number;
  body: string;
  name:string,
  email:string,
  favorite: boolean
};

export type InitialState = {
  posts: Post[];
};
