import { useNavigate } from "react-router-dom"
const PostEditPage = () =>{
    const navigate = useNavigate()

return(<>

<button onClick={()=>navigate("/favorites")}>Favoritos</button>
<button onClick={()=>navigate("/")}>Lista de tareas</button>
</>)

}

export default PostEditPage