import { Route, Routes } from "react-router-dom";
import Footer from "./components/Footer/Footer";
import Header from "./components/Header/Header";
import Home from "./pages/Home/Home";
import Directory from "./pages/Directory/Directory";
import Profile from "./pages/Profile/Profile";
import AllRecipe from "./pages/AllRecipe/AllRecipe";
import Recipe from "./pages/Recipe/Recipe";
export default function App() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          // Home
          <Route path="/" element={<Home />} /> 
          <Route path="allRecipe" element={<AllRecipe/>}/>
          <Route path="recipe" element={<Recipe/>}/>


          <Route path="/directory" element={<Directory />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
