let agua = 50;
let sol = 50;
let nutrientes = 50;

const aguaTxt = document.getElementById("agua");
const solTxt = document.getElementById("sol");
const nutrientesTxt = document.getElementById("nutrientes");
const flor = document.getElementById("flor");
const mensagem = document.getElementById("mensagem");

function atualizar() {

    aguaTxt.textContent = agua;
    solTxt.textContent = sol;
    nutrientesTxt.textContent = nutrientes;

    if (
        agua >= 40 && agua <= 80 &&
        sol >= 40 && sol <= 80 &&
        nutrientes >= 40 && nutrientes <= 80
    ){
        flor.textContent = "🌸";
        mensagem.textContent = "Sua flor está linda!";
        mensagem.style.color = "green";
    }
    else if (
        agua <= 20 ||
        sol <= 20 ||
        nutrientes <= 20
    ){
        flor.textContent = "🥀";
        mensagem.textContent = "A flor está ficando feia!";
        mensagem.style.color = "red";
    }
    else{
        flor.textContent = "🌱";
        mensagem.textContent = "Continue cuidando da flor.";
        mensagem.style.color = "orange";
    }
}

function regar(){
    agua = Math.min(100, agua + 15);
    atualizar();
}

function darSol(){
    sol = Math.min(100, sol + 15);
    atualizar();
}

function adubar(){
    nutrientes = Math.min(100, nutrientes + 15);
    atualizar();
}

setInterval(() => {
    agua = Math.max(0, agua - 4);
    sol = Math.max(0, sol - 3);
    nutrientes = Math.max(0, nutrientes - 2);

    atualizar();
}, 2000);

atualizar();