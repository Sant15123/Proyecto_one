import logo from './logo.svg';
import './App.css';
import Footer from './Componentes/Footer';
import Menu from './Componentes/Menu';


function App() {
  return (
    <div className="App">
    <header>
        <h1>Proyecto one React</h1>
        <Menu/>
    </header>

    <main>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non risus. Suspendisse lectus tortor, dignissim sit amet, adipiscing nec, ultricies sed, dolor. Cras elementum ultricies diam. Maecenas ligula massa, varius a, semper congue, euismod non, mi. Proin porttitor, orci nec nonummy molestie, enim est eleifend mi, non fermentum diam nisl sit amet erat. Duis semper. Duis vel lacus accumsan, aliquam ante quis, iaculis sem. Suspendisse potenti. Donec venenatis vulputate lorem.</p>
    </main>
    <img src="https://pbs.twimg.com/media/FPgZrq7WUAEZRlI.jpg" width="300px" alt="logo" />

    <Footer/>
  </div>
  
  );
}

export default App;
