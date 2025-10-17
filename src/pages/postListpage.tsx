import { useNavigate } from "react-router-dom"

const PostListPage = () =>{

    const navigate = useNavigate()

return(<>

<button onClick={()=>navigate("/favorites")}>Favoritos</button>
<button onClick={()=>navigate("/add")}>Agregar</button>
</>)


}

export default PostListPage