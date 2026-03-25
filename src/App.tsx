

import './App.css'
import Cabecalho from './components/cabecalho'
import Rodape from './components/rodape'
import Barrazul from './paginas/barrazul'
import Flex from './paginas/flex'


function App() {
  

  return (
    <div>
      <h1>Minha primeira página usando o REACT! </h1>
       <Cabecalho />
       <Rodape />

       {/* <Flex /> */}

      <Barrazul />
       
    </div>
  
  )
}

export default App
