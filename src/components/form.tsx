import { useDispatch } from "react-redux"
import { useNavigate } from "react-router-dom"
import { useState } from "react"
import { savePosts } from "../redux/slices/postsSlice"

const PostForm = () =>{

const dispatch = useDispatch()    
const navigate = useNavigate()    
const [comment,setComment] = useState("")
const [name,setName] = useState("")
const [email,setEmail] = useState("")
const [favorite,setFavorite] = useState(false)

const handleSubmit = () =>{

    const newTask = {
        id: Date.now(),
        body: comment,
        name:name,
        email:email,
        favorite: favorite
    }

    dispatch(savePosts(newTask))

}

return(<>
<input type="text" 
value={name} placeholder="Nombre" 
onChange={(e: React.ChangeEvent<HTMLInputElement>) => setName(e.target.value)} required/>

<input type="text" 
value={email} placeholder="Email" 
onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)} required/>

<input type="text" 
value={comment} placeholder="Comenta aqui" 
onChange={(e: React.ChangeEvent<HTMLInputElement>) => setComment(e.target.value)} required/>

<p>Favorito</p>

<input type="checkbox" onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFavorite(e.target.checked)}/>
<button onClick={()=>handleSubmit()}>Guardar</button>

<button onClick={()=>navigate("/favorites")}>Favoritos</button>
<button onClick={()=>navigate("/")}>Lista de tareas</button>


</>)



}

export default PostForm