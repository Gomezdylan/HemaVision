
function Login(){
    return(
        <section className="login-page">
            <div className="login-frame">
                <span className="glass-square glass-top-left"/>
                <span className="glass-square glass-top-right"/>
                <span className="glass-square glass-right"/>
                <span className="glass-square glass-bottom-right"/>
                <div className="login-card">
                    <h1>Login</h1>
                    <form onSubmit={(event) => event.preventDefault()}>
                    <label htmlFor="login-email"></label>
                    <input
                            id="login-email"
                            type="email"
                            placeholder="Email"
                            autoComplete="username"
                            required
                        />

                        <label htmlFor="login-password"></label>
                        <input
                            id="login-password"
                            type="password"
                            placeholder="Password"
                            autoComplete="current-pass"
                            required
                        />

                        <button type="submit"> Sign in </button>
                    </form>
                    <p className="login-access">
                        Need an account? <span>Request access</span> 
                    </p>
                </div>
            </div>
        </section>
    );

}
export default Login;