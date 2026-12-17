import { useActionState } from "react";
import type { CreateState, SearchState } from "./types";

// API: https://dummyjson.com

async function searchPosts(previousState: SearchState, formData: FormData): Promise<SearchState> {
  const query = formData.get("q");
  console.log(query);

  // TODO: axios.get<SearchResponse> on /posts/search with params { q: query, limit: 5 }
  // Return { posts: response.data.posts, error: "" }, or { posts: [], error: "..." } in a catch.
  return previousState;
}

async function createPost(previousState: CreateState, formData: FormData): Promise<CreateState> {
  const title = formData.get("title");
  const body = formData.get("body");
  console.log(title, body);

  // TODO: axios.post<Post> to /posts/add with { title, body, userId: 5 }
  // Return { createdPost: response.data, error: "" }, or { createdPost: null, error: "..." } in a catch.
  return previousState;
}

export default function PostManager() {
  const [searchState, searchAction, isSearching] = useActionState(searchPosts, { posts: [], error: "" });
  const [createState, createAction, isCreating] = useActionState(createPost, { createdPost: null, error: "" });

  // TODO: build the <li> list from searchState.posts with for...of

  return (
    <>
      <h3>Cercar</h3>
      <form action={searchAction}>
        <input name="q" placeholder="Paraula" />
        <button disabled={isSearching}>{isSearching ? "Cercant..." : "Cercar"}</button>
      </form>
      {searchState.error && <p>{searchState.error}</p>}

      <h3>Crear</h3>
      <form action={createAction}>
        <input name="title" placeholder="Títol" required />
        <input name="body" placeholder="Cos" required />
        <button disabled={isCreating}>Crear</button>
      </form>
      {createState.error && <p>{createState.error}</p>}
      {/* TODO: show "Creat el post #<id>: <title>" when createState.createdPost exists */}
    </>
  );
}
