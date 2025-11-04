fetch('https://fakestoreapi.com/products?limit=10')
    .then(response => response.json())
    .then(data => {
        console.log(data);
        const ul = document.getElementById('resultados');
        data.forEach((item) => {
            const li = document.createElement("li");
            li.innerHTML = `
                <a  href="#" style="text-decoration: none; color: red;">
                    <img  width="80" 
                    src= "${item.image}" style="list-style-type: none;">                  
                    <span style="text-decoration: none;" class="item-name">${item.title}</span>
                </a>
        `;
            ul.appendChild(li);
        })
    })
function Search() {
    let input,
        filter,
        ul,
        li,
        a,
        i,
        txtValue,
        count = 0
    // Agora Vamos Pegar Os Elementos HTML
    input = document.getElementById('inputBusca')
    ul = document.getElementById('resultados')
    // Filtrando por produtos
    filter = input.value.toUpperCase();
    // Agora pegando Todas as LIs 
    li = ul.getElementsByTagName("li");
    // Percorrendo todas as Lis: 
    for (i = 0; i < li.length; i++) {
        a = li[i].getElementsByTagName("a")[0];
        txtValue = a.textContent || a.innerText;
        // Verificando se oque o Usuario digitou bate com a tag A
        if (txtValue.toUpperCase().indexOf(filter) > -1) {
            //valor deu certo
            li[i].style.display = "";
            //Contador
            count++
            //Pegando a tag SPAN
            span = li[i].querySelector(".item-name")
            // se existir
            if (span) {
                span.innerHTML = txtValue.replace(new RegExp(filter, "gi"), (Match) => {
                    return "<strong>" + Match + "</strong>"
                })
            }
        } else {
            //Nao mostrar o item da lista 
            li[i].style.display = "none"
        }
    }if(count ===0){
        ul.style.display = 'none'
    }else{
        ul.style.display = 'block'
    }
}