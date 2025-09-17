import {} from 'react'

function Condicional() {
    return(
        <div>
            <h2>Cadastre o e-mail</h2>

            <input
                type="text" 
                id="email"
                name="email"
                placeholder="Digite o seu e-mail"
            />

            <button>Cadastrar</button>
        </div>
    )
}

export default Condicional