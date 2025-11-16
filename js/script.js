//Marcação dos arquivos importantes de jogador, butões, mensagens e mais. // criação da lógica do jogo

let x = document.querySelector(".x");
let o = document.querySelector(".o");
let boxes = document.querySelectorAll(".box");
let buttons = document.querySelectorAll("#buttons-container button");
let messageContainer = document.querySelector("Message");
let messageText = document.querySelector("#message p");
// let secondPlayer;

// Contador de jogadas

let player1 = 0;
let player2 = 0;

// Add event click aos bboxes

for (let i = 0; i < boxes.length; i++) {
  // Quando o jogador clicar na caixa
  boxes[i].addEventListener("click", function () {
    let el = checkEl(player1, player2);

    if (player1 == player2) {
      // x
      el = x;
    } else {
      // o
      el = o;
    }

    if (this.childNodes.length == 0) {
      let cloneEl = el.cloneNode(true);

      this.appendChild(el.cloneNode(true));

      //computar jogada
      if (player1 == player2) {
        player1++;
      } else {
        player2++;
      }
    }
  });
}

// Check de quem estará jogando no momento

function checkEl(player1, player2) {
  if (player1 == player2) {
    el = x;
  } else {
    el = o;
  }

  return el;
}


// checar o vencedor da rodada

function checkWinCondition() {
  
}