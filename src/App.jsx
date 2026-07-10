import Saudacao from './components/Saudacao';
import Perfil from './components/Perfil';
import Contador from './components/Contador';
import Interruptor from './components/Interruptor';

function App() {
  return (
    <div>
      <Saudacao />
      <Perfil nome="Antonio" />
      <Perfil nome="Wallysom" />
      <Contador />
      <Interruptor />
    </div>
  );
}

export default App;