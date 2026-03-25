import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <main className="App-header">
      <div className="Main-container">
        <div className='Auth-container'>
          <h1>Sign Up</h1>
          <div className='Auth-form'>
            <div className='Auth-form-item'>
              <label>Usuário:</label>
              <input type="text" placeholder='Username' />
            </div>
            <div className='Auth-form-item'>
              <label>Senha:</label>
              <input type="password" placeholder='Password' />
            </div>
            <button>Submit</button>
          </div>
        </div>
      </div>
    </main>
  );
}

export default App;
