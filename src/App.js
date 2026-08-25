import logo from './logo.svg';
import './App.css';
// import Demo from './components/Demo';
// import Demo1 from './components/Demo1';
// import Padre from './components/Padre';
import Sample from './components/Sample';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        {/* <Demo/> */}
        {/* <Demo1/> */}
        {/* <Padre/> */}
        <Sample/>
      </header>
    </div>
  );
}

export default App;
