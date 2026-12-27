import { useState } from "react";
import { apiFetch, setToken } from "../api";

function Login({onLoginSuccess, onRequestAccess}){
    const [loginMessage, setLoginMessage] = useState("");

async function handleSignIn(event) {
    event.preventDefault();
    setLoginMessage("");

    const formData = new FormData(event.currentTarget);

    try{
        const response = await apiFetch("http://localhost:8000/auth", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                email: formData.get("email"),
                password: formData.get("password"),
            }),
        });

        if(response.ok) {
            const data = await response.json();
            setToken(data.access_token);
            onLoginSuccess();
        } else if( response.status === 401) {
            setLoginMessage("Invalid email or password");
        } else{
            setLoginMessage("Something went wrong. Please Try again. ");
        }
    } catch {
        setLoginMessage("Could not reach the backend.");
    }
}
    return(
        <section className="login-page">
            <div className="login-frame">
                <span className="glass-square glass-top-left"/>
                <span className="glass-square glass-top-right"/>
                <span className="glass-square glass-right"/>
                <span className="glass-square glass-bottom-right"/>
                <div className="login-card">
                    <h1>Login</h1>
                    <form onSubmit={handleSignIn}>
                    <label htmlFor="login-email"></label>
                    <input
                            id="login-email"
                            type="email"
                            name="email"
                            placeholder="Email"
                            autoComplete="username"
                            required
                        />

                        <label htmlFor="login-password"></label>
                        <input
                            id="login-password"
                            type="password"
                            name="password"
                            placeholder="Password"
                            autoComplete="current-pass"
                            required
                        />

                        <button type="submit"> Sign in </button>
                        <p role="status">{loginMessage}</p>
                    </form>
                    <p className="login-access">
                        Need an account? <span onClick={onRequestAccess}>Request access</span> 
                    </p>
                </div>
            </div>
        </section>
    );

}
export default Login;