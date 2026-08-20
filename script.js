function mostrar() {
    document.getElementById("funcionalidades").style.display = "block";
    document.getElementById("contato").style.display = "block";
}

document.getElementById("form-contato").addEventListener("submit", function(event) {

    event.preventDefault();

    var nome = document.getElementById("nome").value;
    var email = document.getElementById("email").value;

    if (nome == "" || email == "") {
        alert("Preencha todos os campos!");
    } else {
        alert("Mensagem enviada com sucesso!");
    }

});