import './Inicio.scss';
import { Link } from 'react-router';

function Inicio() {

  return (
    <>
      <div className='container-inicio'>
        <h1>Nome: João Pedro dos Santos Cezar</h1>
        <h1>Nome: Marcos Souza do Carmo</h1>
        <br />
        <h1>Informática A</h1>

        <Link to={'../'}><button>Inicio</button></Link>
        <Link to={'../Multiplicar'}><button>Ex A</button></Link>
        <Link to={'../Dividir'}><button>Ex B</button></Link>
      </div>
    </>
  )
}

export default Inicio
