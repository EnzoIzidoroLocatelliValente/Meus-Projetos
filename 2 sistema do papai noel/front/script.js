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

function cadastrar(){
    let nome =document.getElementById('nome').value
    let email =document.getElementById('email').value
    let cpf =document.getElementById('cpf').value
    let senha =document.getElementById('senha').value
    let senha2 =document.getElementById('senha2').value

    if (senha==senha2) {
        fetch('http://localhost:3000/cadastro', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                nome: nome,
                email: email,
                cpf: cpf,
                senha: senha
            })
        })
        .then(response => response.json())
        .then(data => {
            alert("Cadastro realizado com sucesso!");
            window.location.href = 'login.html';
        })
        .catch(error => {
            console.error('Error:', error);
            alert("Erro ao cadastrar usuário");
        });
    } else {
        alert("Senhas diferentes");
    }
}