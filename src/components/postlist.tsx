
import { useSelector } from "react-redux";
import type { RootState } from "../redux/store";
import PostComment from "./post";



const PostList = () =>{
 const posts = useSelector((state: RootState) => state.posts.posts);
return(<>

   {posts.map((post) => (
        <PostComment post={post} key={post.id} />
      ))}

</>)

}

export default PostList