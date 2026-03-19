 let proposalShown = false;
  const text = "From tuition love to forever… 💖 11 years strong together 💑 Every moment with you is special ✨ You are my happiness always 😊 I will love you forever Abitha ❤️";

let index = 0;
const emojis = ["💖", "❤️‍🩹", "💘", "❤️", "💞", "💕"];
let board = [];
const rows = 6;
const cols = 6;
let score = 0;
let startX = 0;
let startY = 0;
let currTile = null;

const canvas = document.getElementById("confetti");
const ctx = canvas?.getContext("2d");
let confetti = [];
let confettiRunning = false;

function typeEffect() {
  const el = document.getElementById("typingText");
  if (!el) return;

  if (index < text.length) {
    el.innerHTML += text.charAt(index);
    index++;
    setTimeout(typeEffect, 40);
  }
}

function toggleMenu() {
  const nav = document.getElementById("navMenu");
  nav?.classList.toggle("show");
}

function showMessage() {
  document.getElementById("loveMessage")?.classList.add("show");
}

function initMessagePopup() {
  const loveMessage = document.getElementById("loveMessage");
  if (!loveMessage) return;

  loveMessage.addEventListener("click", (e) => {
    if (e.target === loveMessage) {
      loveMessage.classList.remove("show");
    }
  });
}

function initScrollAnimations() {
  const boxes = document.querySelectorAll(".memory-box");

  const update = () => {
    const triggerBottom = window.innerHeight * 0.85;
    boxes.forEach((box) => {
      const boxTop = box.getBoundingClientRect().top;
      if (boxTop < triggerBottom) box.classList.add("show");
    });
  };

  window.addEventListener("scroll", update);
  window.addEventListener("resize", update);
  update();
}

function createBoard() {
  const boardDiv = document.getElementById("board");
  if (!boardDiv) return;

  // clear previous board (in case init is called multiple times)
  boardDiv.innerHTML = "";
  board = [];

  for (let i = 0; i < rows * cols; i++) {
    const tile = document.createElement("div");
    tile.classList.add("tile");
    tile.innerHTML = emojis[Math.floor(Math.random() * emojis.length)];

    tile.addEventListener("mousedown", (e) => {
      startX = e.clientX;
      startY = e.clientY;
      currTile = tile;
    });

    tile.addEventListener("mouseup", (e) => {
      handleSwipe(e.clientX, e.clientY);
    });

    tile.addEventListener("touchstart", (e) => {
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      currTile = tile;
    });

    tile.addEventListener("touchend", (e) => {
      handleSwipe(e.changedTouches[0].clientX, e.changedTouches[0].clientY);
    });

    boardDiv.appendChild(tile);
    board.push(tile);
  }
}

function handleSwipe(endX, endY) {
  if (!currTile) return;
  const dx = endX - startX;
  const dy = endY - startY;
  const index = board.indexOf(currTile);
  let target = null;

  const isHorizontal = Math.abs(dx) > Math.abs(dy);

  if (isHorizontal) {
    if (dx > 30 && index % cols < cols - 1) target = board[index + 1];
    else if (dx < -30 && index % cols > 0) target = board[index - 1];
  } else {
    const row = Math.floor(index / cols);
    if (dy > 30 && row < rows - 1) target = board[index + cols];
    else if (dy < -30 && row > 0) target = board[index - cols];
  }

  if (target) {
    const temp = currTile.innerHTML;
    currTile.innerHTML = target.innerHTML;
    target.innerHTML = temp;
  }
}

function checkMatch() {
  for (let i = 0; i < board.length; i++) {
    const current = board[i].innerHTML;
    if (!current) continue;

    // Horizontal
    if (i % cols < cols - 2) {
      if (current === board[i + 1].innerHTML && current === board[i + 2].innerHTML) {
        clearTiles([i, i + 1, i + 2]);
      }
    }

    // Vertical
    if (i < cols * (rows - 2)) {
      if (current === board[i + cols].innerHTML && current === board[i + cols * 2].innerHTML) {
        clearTiles([i, i + cols, i + cols * 2]);
      }
    }
  }

  dropTiles();
}

function clearTiles(indices) {
  indices.forEach(i => board[i].innerHTML = "");

  score += 10;
  document.getElementById("score").innerText = score;

  console.log("Score:", score); // DEBUG 👈

 if (score >= 40 && !proposalShown) {
  proposalShown = true;

  setTimeout(() => {
    const proposal = document.getElementById("proposal");
    if (proposal) {
      proposal.style.display = "flex"; // ⭐ IMPORTANT
    }
  }, 200);
}
}

function dropTiles() {
  for (let c = 0; c < cols; c++) {
    for (let r = rows - 1; r >= 0; r--) {
      const i = r * cols + c;
      if (board[i].innerHTML !== "") continue;

      let above = i - cols;
      while (above >= 0 && board[above].innerHTML === "") above -= cols;

      if (above >= 0) {
        board[i].innerHTML = board[above].innerHTML;
        board[above].innerHTML = "";
      } else {
        board[i].innerHTML = emojis[Math.floor(Math.random() * emojis.length)];
      }
    }
  }
}

function initGame() {
  createBoard();
  setInterval(checkMatch, 400);

  const noBtn = document.getElementById("noBtn");
  if (noBtn) {
    const moveNo = () => {
  const box = document.querySelector(".proposal-box");

  const boxRect = box.getBoundingClientRect();
  const btnRect = noBtn.getBoundingClientRect();

  const maxX = boxRect.width - btnRect.width - 20;
  const maxY = boxRect.height - btnRect.height - 20;

  const x = Math.random() * maxX;
  const y = Math.random() * maxY;

  noBtn.style.position = "absolute";
  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";
};

    noBtn.addEventListener("mouseover", moveNo);
    noBtn.addEventListener("touchstart", moveNo);
  }
}

function closeProposal() {
  const proposal = document.getElementById("proposal");
  if (proposal) proposal.style.display = "none";
}

function acceptLove() {
  closeProposal();
  const success = document.getElementById("success");
  if (success) success.style.display = "flex";
  startConfetti();
}

function initConfettiCanvas() {
  if (!canvas || !ctx) return;

  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };

  resize();
  window.addEventListener("resize", resize);
}

function startConfetti() {
  if (!ctx) return;
  if (confettiRunning) return;

  confettiRunning = true;
  confetti = [];
  for (let i = 0; i < 150; i++) {
    confetti.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 6 + 2,
      d: Math.random() * 5,
      color: `hsl(${Math.random() * 360}, 90%, 60%)`,
    });
  }

  animateConfetti();
}

function animateConfetti() {
  if (!ctx) return;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  confetti.forEach((c) => {
    ctx.fillStyle = c.color;
    ctx.fillRect(c.x, c.y, c.r, c.r);
    c.y += c.d;
    if (c.y > canvas.height) c.y = 0;
  });

  requestAnimationFrame(animateConfetti);
}

function init() {
  typeEffect();
  initMessagePopup();
  initScrollAnimations();
  initGame();
  initConfettiCanvas();

  // Close mobile nav on link click
  document.querySelectorAll("nav a").forEach((link) => {
    link.addEventListener("click", () => {
      document.getElementById("navMenu")?.classList.remove("show");
    });
  });
}

window.addEventListener("DOMContentLoaded", init);

function closeSuccess(){
  document.getElementById("success").style.display = "none";
}
window.addEventListener("scroll", () => {
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll("nav a");

  sections.forEach((sec, i) => {
    const top = sec.offsetTop - 100;
    if (scrollY >= top) {
      navLinks.forEach(link => link.classList.remove("active"));
      if(navLinks[i]) navLinks[i].classList.add("active");
    }
  });
});

function updateLoveTime(){
  const startDate = new Date("March 20, 2016 00:00:00");
  const now = new Date();

  const diff = now - startDate;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  document.getElementById("loveTime").innerHTML =
    `${days} Days 💖 ${hours} Hours ⏰ ${minutes} Min ⏳ ${seconds} Sec`;
}

setInterval(updateLoveTime, 1000);
updateLoveTime();
