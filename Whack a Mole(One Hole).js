let score = 0, hit = false, secs = [1000, 2000, 3000, 4000, 5000], timer = secs[Math.floor(Math.random() * 5)], spawnrate = setTimeout(spawnMole, timer);
updateScore();

function updateScore() {
  document.getElementById("score").innerText = `${score} points`;
}

function decreaseScore() {
  if (!hit) {
    --score;
    moleDissappearence();
    respawn();
  }
}

function moleDissappearence() {
  document.querySelector(".hole").style.backgroundColor = "rgb(0, 0, 0)";
  updateScore();
}

function respawn() {
  timer = secs[Math.floor(Math.random() * 5)];
  clearTimeout(spawnrate);
  spawnrate = setTimeout(spawnMole, timer);
}

function spawnMole() {
  hit = false;
  document.querySelector(".hole").style.backgroundColor = "rgb(170, 125, 85)";
  let escaping = setTimeout(decreaseScore, timer);
}

function whack() {
  if (document.querySelector(".hole").style.backgroundColor == "rgb(170, 125, 85)") {
    ++score;
    moleDissappearence();
    hit = true;
    respawn();
  }
}
