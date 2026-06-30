import { useState } from "react";

function LoginScreen(){
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");

    function handleLogin(e){
        e.preventDefault();
        console.log("Login:", {email,senha});
    }

    return(
        <div style={{maxWidth: "300px", margin: "100px auto"}}>
            <h2>Styli - login</h2>

            <form onSubmit={handleLogin}>
                <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                />

                <br /><br />

                <input
                type="password"
                placeholder="Senha"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                />

                <br /><br />

                <button type="submit">Entrar</button>
                <div></div>
                <button type="submit">Esqueci minha senha</button>
                <div></div>
                <button type="submit">Cadastrar</button>
                    </form>
        </div>
    );
}

export default LoginScreen;