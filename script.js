let tarefas = []



function adicionarTarefa() {
    

    const inputTarefa = document.getElementById("inputTarefa")
    let tarefa = inputTarefa.value.trim() 

    const mensagem = document.getElementById("mensagem")


    if (tarefa == ""){
       
      let mensagemErro = "Digite uma tarefa para adicioná-la a sua lista"
      mensagem.textContent = mensagemErro
      mensagem.style.color = "#A34743"
   } else{
        
        let mensagemSucesso = "Tarefa adicionada com sucesso!";
        mensagem.textContent = mensagemSucesso
        mensagem.style.color = "#181818"
        tarefas.push(tarefa)
        renderizarTarefas()
   }
   
    inputTarefa.value = ""


}

function renderizarTarefas(){

    const listaTarefas = document.getElementById("listaTarefas")
    listaTarefas.innerHTML = ""

    //for itens na lista
    //1. item inicial (iterador)
    //2. item final (condição)
    //3. se vai de 1 em 1 elemento ou se pula (frequencia)

    //for (iterador, condição, frequencia)
    
    for(let i = 0; i < tarefas.length; i++){
        let novaTarefa = document.createElement("li")
        novaTarefa.textContent = tarefas[i]

        //criando elemento html pelo java script
        let botaoRemover = document.createElement("button")
        botaoRemover.className = "remover"
        botaoRemover.textContent = "Remover"
        botaoRemover.onclick = () => removerTarefa(i)

        let botaoEditar = document.createElement("button")
        botaoEditar.className = "editar"
        botaoEditar.textContent = "Editar"
        botaoEditar.onclick = () => editarTarefa(i)

        novaTarefa.appendChild(botaoEditar)
        novaTarefa.appendChild(botaoRemover)
        listaTarefas.appendChild(novaTarefa)
    }
}

function removerTarefa(i){
    tarefas.splice(i, 1)

    const mensagem = document.getElementById("mensagem")
    mensagem.textContent = "Tarefa removida com sucesso"


    renderizarTarefas()
}

function editarTarefa(i){
    let tarefaEditada = prompt("Edite a tarefa: ")
    if (tarefaEditada.trim() !== "") {
        tarefas[i] = tarefaEditada

        const mensagem = document.getElementById("mensagem")
        mensagem.textContent = "Tarefa editada com sucesso!"


        renderizarTarefas()
    }
}




