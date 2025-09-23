import './Login.css';


function Login() {
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Tentativa de login");
    };

    return (
        <div className="login-container">
            <h2>Login</h2>
            <form className="login-form" onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="username">Email:</label>
                    <input 
                        type="email" 
                        id="username" 
                        name="username" 
                        required 
                        placeholder="Digite seu email"
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="senha">Senha:</label>
                    <input 
                        type="senha" 
                        id="senha" 
                        name="senha" 
                        required 
                        placeholder="Digite sua senha"
                    />
                </div>
                <button type="submit" className="login-button">Login</button>
                <p className="signup-link">
                    Você não tem conta? <a href="/Cadastro">Cadastre-se</a>
                </p>
            </form>
        </div>
    );
}

export default Login;
