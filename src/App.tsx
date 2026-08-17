import Card from "./components/card/Card"
import Navbar from "./components/navbar/Navbar"
import Home from "./pages/home/Home"

function App() {


  return (
    <>
      <Navbar />
      <Home />
      <Card icone={undefined} titulo={""} />
    </>
  )
}

export default App
