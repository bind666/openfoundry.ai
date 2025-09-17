import './App.css'
import Description from './components/Description'
import Footer from './components/Footer'
import Navbar from './components/Navbar'

function App() {

  return (
    <>
      <div className='px-[120px] min-h-screen bg-black py-5'>
        <Navbar/>
        <Description/>
        <Footer/>
      </div>
    </>
  )
}

export default App
