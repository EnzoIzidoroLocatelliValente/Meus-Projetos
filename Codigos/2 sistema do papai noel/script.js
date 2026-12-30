function logar(){
    const name = document.getElementById('nome').value
    const password = document.getElementById('senha').value

    if (name=="papai noel" && password=="1234") {
        window.location.href='inicio.html'
    }
    else{
        alert("usuario ou senha incorretos")
    }
}
//começa do grão de areia pra ir pra galaxia(eu espero)