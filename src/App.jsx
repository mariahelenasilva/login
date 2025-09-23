import { useState } from 'react';
import './App.css';

function App() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [mensagem, setMensagem] = useState(null); // para mostrar mensagens
  const [sucesso, setSucesso] = useState(false);  // para mostrar sucesso

  // Simulação de dados de login (mock)
  const usuarioMock = {
    email: 'teste@exemplo.com',
    senha: '123456'
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // simular login com mock
    if (email === usuarioMock.email && senha === usuarioMock.senha) {
      setSucesso(true);
      setMensagem(`Bem-vindo, ${email}! Login realizado com sucesso.`);
    } else {
      setSucesso(false);
      setMensagem('Email ou senha incorretos.');
    }
  };

  return (
    <div className="login-container">
      <h1>Login</h1>
      <form onSubmit={handleSubmit} className="login-form">
        <label>
          E-mail:
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="Digite seu e-mail"
          />
        </label>

        <label>
          Senha:
          <input
            type="password"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            required
            placeholder="Digite sua senha"
          />
        </label>

        <button type="submit">Entrar</button>
      </form>

      {/* Mensagens de feedback */}
      {mensagem && (
        <p
          style={{
            color: sucesso ? 'green' : 'red',
            marginTop: '10px'
          }}
        >
          {mensagem}
        </p>
      )}

      {/* Link de cadastro */}
      <p className="signup-link" style={{ marginTop: '15px' }}>
        Você não tem conta? <a href="/signup">Cadastre-se</a>
      </p>
    </div>
  );
}

export default App;
