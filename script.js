// mensagem quando a página carrega
window.onload = function(){
    console.log("Página carregada com sucesso!");
}

// botão voltar ao topo
const topBtn = document.getElementById("topBtn");

window.onscroll = function(){
    if(document.body.scrollTop > 200 || document.documentElement.scrollTop > 200){
        topBtn.style.display = "block";
    }else{
        topBtn.style.display = "none";
    }
}

topBtn.onclick = function(){
    window.scrollTo({
        top:0,
        behavior:"smooth"
    });
}

// destaque do menu ao clicar
const links = document.querySelectorAll("nav a");

links.forEach(link => {
    link.addEventListener("click", function(){
        links.forEach(l => l.style.color = "white");
        this.style.color = "yellow";
    });
});