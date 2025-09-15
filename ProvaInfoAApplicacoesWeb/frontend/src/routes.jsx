import { BrowserRouter, Routes, Route } from 'react-router';

import Inicio from './pages/Inicio.jsx';
import Multiplicar from './pages/Multiplicar.jsx';
import Dividir from './pages/Dividir.jsx';

export default function Navegacao() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path='/' element={<Inicio />} />
                <Route path='/Multiplicar' element={<Multiplicar />} />
                <Route path='/Dividir' element={<Dividir />} />
            </Routes>
        </BrowserRouter>
    )
}