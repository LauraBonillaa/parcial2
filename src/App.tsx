import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import PostEditPage from './pages/posteditpage';
import PostFavoritesPage from './pages/postfavoritespage';
import PostFormPage from './pages/postformpage';
import PostListPage from './pages/postListpage';
import './App.css'

function App() {
 

  return (
    <>
   <Router>
          <Routes>
            <Route index element={<PostListPage />} />
            <Route path="/" element={<PostListPage />} />
            <Route path="/add" element={<PostFormPage />} />
            <Route path="/favorites" element={<PostFavoritesPage />} />
            <Route path="/edit/:id" element={<PostEditPage />} />
           
            
          </Routes>
        </Router>
    </>
  )
}

export default App
