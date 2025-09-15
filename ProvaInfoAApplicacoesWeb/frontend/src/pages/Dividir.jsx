import { useState } from 'react'
import './Dividir.scss';
import { Link } from 'react-router';

export default function Dividir() {
  const [num1, setNum1] = useState(0)
  const [num2, setNum2] = useState(0)
  const [result, setResult] = useState(0)

    function Dividir() {

        let resultado = num1 / num2;

        setResult(resultado);
    }


  return (
      <div className='container-divisao'>

        <Link to={'../'}><button>Inicio</button></Link>
        <Link to={'../Multiplicar'}><button>Ex A</button></Link>
        <Link to={'../Dividir'}><button>Ex B</button></Link>

        <h1>Exercício B - Divisão</h1>
        <div className='quadro-texto'>
            <h2>Informe os valores nos campos abaixo para calcular a divisão deles</h2>
        </div>


        <div className='quadro-menor'>
            <p>Número 1</p>
            <input value={num1} onChange={(e) => setNum1(e.target.value)} />
            <p>Número 2</p>
            <input value={num2} onChange={(e) => setNum2(e.target.value)}/>
            <br />
            <br />
            <button className='botao-conta' onClick={Dividir}>Dividir</button>
            <br />
            <p>Resultado: {result}</p>
        </div>
      </div>
  )
}