document.getElementById("form-contato").addEventListener("submit", function(evento){
  evento.proventDefault();
  
  var nome= document. getElementById("nome"). value;
  var email= document. getElementById ("email"). value;

  if (nome ==="" || Email ===""){
    alert ("Por favor, preencha todos os campos.");
  }else {
    alert("Mensagem enviada com sucesso!")
  }
});