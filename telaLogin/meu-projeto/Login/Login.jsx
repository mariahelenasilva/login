import './Login.css';

function Login() {
    return (
        <div className="login-container">
            <h2>Login</h2>
            <form className="login-form">
                <div className="form-group">
                    <label htmlFor="username">Email:</label>
                    <input type="email" id="username" name="username" required />
                </div>
                <div className="form-group">
                    <label htmlFor="password">Password:</label>
                    <input type="password" id="password" name="password" required />
                </div>
                <button type="submit" className="login-button">Login</button>
                <p className="signup-link">Don't have an account? <a href="/signup">Sign up</a></p>
            </form>
        </div>
    );
}
export default Login;
