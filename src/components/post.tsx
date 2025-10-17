import type { Post } from "../types/postTypes"



type postProps ={
post:Post
}


const PostComment = ({post}: postProps) =>{


return(<>
<input type="text" />
<p>{post.email}</p>
<p>{post.name}</p>
<button>Editar</button>


</>)

}

export default PostComment