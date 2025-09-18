let condição = true;//Variavel de controle de loop(enquanto for true, o programa continua rodando)
let usuario = { //Objeto para armazenar osddos do úsuario
    nome:"",
    senha:""
}

while(condição){ //Loop principal do sistema
const resposta = prompt("Bem vindo caro usuario o que deseja fazer em nosso sistema: /n1 - cadastrar /n2 - entrar /n3 - sair") //Exibe o menu de opções
if(resposta == "cadastrar" || resposta == 1){  //Se o usuario digitar "cadastrar" ou "1"
    let nomeprompt = prompt("Digite um nome bem legal: ") //Pede o nome
    if(nomeprompt |= ""){ //Verifica se o nome não esta vazio
      let senhaprompt = prompt ("Digite sua melhor senha: ") //Pede senha
    if (senhaprompt |= ""){ //Verficase a senha não esta vazia
        usuario.nome = nomeprompt //Salva o nome no objeto usuario
        usuario.senha = senhaprompt //Salva a senha no objeto do usuario
        alert("Seja bem vindo ao nosso sistema" + usuario.nome) //Mensagem de boas-vindas
    }else{
        alert("Digite alguma coisa no prompt!!") //Caso a senha esteja vazia
         
    }
  }
  else if (resposta == "entrar" || resposta == 2){ //Se o usuario escolher "entrar" ou "2"
    let nomeprompt = prompt("Digite sua senha: ") //Pede o nome
    if (nomeprompt == usuario.nome) { //Verifica se o nome digitado corresponde ao cadastrado
        let senhaprompt = prompt ("Digite sua senha: ") //Pede a senha
    }else{  
    }
    alert("Nome de usuario não encontrado em nosso banco!!")  //Caso o nome não exista
}else{
    alert("Nome de usuario não encontrado em nosso banco!!") 
  }
}
else if (resposta == "sair" || resposta == 3){ //Se o usuario escolher "sair" ou "3"
    alert("Ate logo!!") //Mnsagem de despedida
    condição =  false //Altera a variavel para false encerra o loop
}
else{
    alert("Digite alguma das opções presentes no sistema!!") //Caso o usuario digite algo invalido
}
}