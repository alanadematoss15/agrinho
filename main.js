const game = document.getElementById("game");
const player = document.getElementById("player");

const pontosTxt = document.getElementById("pontos");
const vidaTxt = document.getElementById("vida");
const faseTxt = document.getElementById("fase");

const mensagem = document.getElementById("mensagem");

let playerX = 100;
let playerY = 300;

let pontos = 0;
let vida = 3;
let fase = 1;

let velocidadePlayer = 5;
let velocidadePedra = 4;

let jogoRodando = false;

const teclas = {};

/* CONTROLES */

document.addEventListener("keydown", (e)=>{
  teclas[e.key] = true;
});

document.addEventListener("keyup", (e)=>{
  teclas[e.key] = false;
});

/* INICIAR */

mensagem.addEventListener("click", iniciarJogo);

function iniciarJogo(){

  mensagem.style.display = "none";

  jogoRodando = true;

  criarMilho();

  for(let i = 0; i < fase; i++){
    criarPedra();
  }

  atualizar();

}

/* LOOP PRINCIPAL */

function atualizar(){

  if(!jogoRodando) return;

  moverPlayer();

  requestAnimationFrame(atualizar);

}

/* MOVIMENTO */

function moverPlayer(){

  if(teclas["ArrowRight"] || teclas["d"]){
    playerX += velocidadePlayer;
  }

  if(teclas["ArrowLeft"] || teclas["a"]){
    playerX -= velocidadePlayer;
  }

  if(teclas["ArrowUp"] || teclas["w"]){
    playerY -= velocidadePlayer;
  }

  if(teclas["ArrowDown"] || teclas["s"]){
    playerY += velocidadePlayer;
  }

  const limiteX = window.innerWidth - 150;
  const limiteY = window.innerHeight - 160;

  if(playerX < 0) playerX = 0;
  if(playerY < 0) playerY = 0;

  if(playerX > limiteX) playerX = limiteX;
  if(playerY > limiteY) playerY = limiteY;

  player.style.left = playerX + "px";
  player.style.top = playerY + "px";
}

/* MILHO */

function criarMilho(){

  const milho = document.createElement("div");

  milho.classList.add("coleta");

  milho.innerHTML = "🌽";

  milho.style.left =
    Math.random() * (window.innerWidth - 100) + "px";

  milho.style.top =
    Math.random() * (window.innerHeight - 200) + "px";

  game.appendChild(milho);

  const loop = setInterval(()=>{

    if(colidiu(player, milho)){

      pontos += 10;

      pontosTxt.innerHTML = pontos;

      milho.remove();

      clearInterval(loop);

      verificarFase();

      criarMilho();

    }

  }, 20);

}

/* PEDRAS */

function criarPedra(){

  const pedra = document.createElement("div");

  pedra.classList.add("inimigo");

  pedra.style.left = window.innerWidth + "px";

  pedra.style.top =
    Math.random() * (window.innerHeight - 200) + "px";

  game.appendChild(pedra);

  let velocidadeAtual = velocidadePedra + fase;

  const loop = setInterval(()=>{

    let x = parseInt(pedra.style.left);

    x -= velocidadeAtual;

    pedra.style.left = x + "px";

    /* colisão */

    if(colidiu(player, pedra)){

      vida--;

      vidaTxt.innerHTML = vida;

      pedra.remove();

      clearInterval(loop);

      if(vida <= 0){

        gameOver();

      }else{

        criarPedra();

      }

    }

    /* saiu da tela */

    if(x < -100){

      pedra.remove();

      clearInterval(loop);

      criarPedra();

    }

  }, 20);

}

/* FASES */

function verificarFase(){

  if(pontos >= fase * 50){

    fase++;

    faseTxt.innerHTML = fase;

    /* aumenta dificuldade */

    velocidadePedra += 1;

    velocidadePlayer += 0.3;

    mostrarFase();

    /* adiciona mais pedras */

    criarPedra();

  }

}

function mostrarFase(){

  const aviso = document.createElement("div");

  aviso.innerHTML =
    "🚜 FASE " + fase;

  aviso.style.position = "absolute";
  aviso.style.top = "40%";
  aviso.style.left = "50%";

  aviso.style.transform =
    "translate(-50%, -50%)";

  aviso.style.background = "white";

  aviso.style.padding = "20px";

  aviso.style.fontSize = "40px";

  aviso.style.borderRadius = "20px";

  aviso.style.zIndex = "999";

  game.appendChild(aviso);

  setTimeout(()=>{
    aviso.remove();
  }, 2000);

}

/* COLISÃO */

function colidiu(a, b){

  const aRect = a.getBoundingClientRect();
  const bRect = b.getBoundingClientRect();

  return !(
    aRect.top > bRect.bottom ||
    aRect.bottom < bRect.top ||
    aRect.right < bRect.left ||
    aRect.left > bRect.right
  );

}

/* GAME OVER */

function gameOver(){

  jogoRodando = false;

  mensagem.style.display = "block";

  mensagem.innerHTML =
    "💀 GAME OVER <br><br>" +
    "Pontuação: " + pontos +
    "<br><br>" +
    "Fase alcançada: " + fase +
    "<br><br>" +
    "Clique para jogar novamente";

  setTimeout(()=>{
    location.reload();
  }, 4000);

}