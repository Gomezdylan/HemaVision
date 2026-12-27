import { useState } from "react";
import { apiFetch } from "../api";

function Create({ onAccountCreated, onBack}){
    const [message, setMessage] = useState("");

async function handleCreateAccount(event) {
    event.preventDefault();
    setMessage("");

    const formData = new FormData(event.currentTarget);

    try{
        const response = await apiFetch("http://localhost:8000/createUser", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                email: formData.get("email"),
                password: formData.get("password"),
                role: "Student" /* eventually this needs to be figured out*/ 
            }),
        });

        if(response.ok) {
            onAccountCreated();
        } else if( response.status === 409) {
            setMessage("An account with this email already exists.");
        } else{
            setMessage("Something went wrong. Please Try again. ");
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
                    <h1>Create Account</h1>
                    <p role="status">{message}</p>
                    <form onSubmit={handleCreateAccount}>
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
                            autoComplete="new-password"
                            required
                        />

                        <button type="submit"> Create Account </button>
                        <p role="status">{message}</p>
                    </form>
                    <p className="login-access">
                        <span onClick={onBack}>Back to sign in</span> 
                    </p>
                </div>
            </div>
        </section>
    );

}
export default Create;