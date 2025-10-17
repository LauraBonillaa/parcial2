import { useNavigate } from "react-router-dom"

const PostFavoritesPage = () =>{
    const navigate = useNavigate()

return(<>

<button onClick={()=>navigate("/favorites")}>Favoritos</button>
<button onClick={()=>navigate("/")}>Lista de tareas</button>
</>)

}

export default PostFavoritesPage