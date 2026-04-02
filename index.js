let homeScore = 0;
let guestScore = 0;

// personal fouls (akumulasi sepanjang game)
let homePersonalFouls = 0;
let guestPersonalFouls = 0;

// team fouls (reset tiap period)
let homeTeamFouls = 0;
let guestTeamFouls = 0;

let period = 1;
let timerSeconds = 10 * 60; // 10 menit dalam detik
let timerInterval;

function updateScore(team, points) {
  if (team === "home") {
    homeScore += points;
    document.getElementById("home-score").textContent = homeScore;
  } else {
    guestScore += points;
    document.getElementById("guest-score").textContent = guestScore;
  }
  highlightLeader();
}

function newGame() {
  homeScore = 0;
  guestScore = 0;
  homePersonalFouls = 0;
  guestPersonalFouls = 0;
  homeTeamFouls = 0;
  guestTeamFouls = 0;
  period = 1;
  timerSeconds = 10 * 60;
  clearInterval(timerInterval);

  document.getElementById("home-score").textContent = homeScore;
  document.getElementById("guest-score").textContent = guestScore;
  document.getElementById("home-personal-fouls").textContent =
    homePersonalFouls;
  document.getElementById("guest-personal-fouls").textContent =
    guestPersonalFouls;
  document.getElementById("home-team-fouls").textContent = homeTeamFouls;
  document.getElementById("guest-team-fouls").textContent = guestTeamFouls;
  document.getElementById("period").textContent = period;
  document.getElementById("timer").textContent = "10:00";
  document.getElementById("leader").textContent = "";

  // Sembunyikan tombol New Game, tampilkan Start Game
  document.getElementById("new-game-btn").style.display = "none";
  document.getElementById("start-game-btn").style.display = "inline-block";

  // sembunyikan tombol fouls dan skor
  document.getElementById("foul-buttons").style.display = "none";
  document.getElementById("home-buttons").style.display = "none";
  document.getElementById("guest-buttons").style.display = "none";
}

function highlightLeader() {
  if (homeScore > guestScore) {
    document.getElementById("leader").textContent = "Leader: HOME";
  } else if (guestScore > homeScore) {
    document.getElementById("leader").textContent = "Leader: GUEST";
  } else {
    document.getElementById("leader").textContent = "It's a tie!";
  }
}

function startGame() {
  if (period >= 4) {
    document.getElementById("leader").textContent = "Game Over";
    // Tampilkan New Game, sembunyikan Start Game
    document.getElementById("new-game-btn").style.display = "inline-block";
    document.getElementById("start-game-btn").style.display = "none";
    return;
  }

  clearInterval(timerInterval);
  timerSeconds = 10 * 60;

  // Sembunyikan Start Game, tampilkan New Game
  document.getElementById("start-game-btn").style.display = "none";
  document.getElementById("new-game-btn").style.display = "inline-block";

  // tampilkan tombol fouls dan skor
  document.getElementById("foul-buttons").style.display = "block";
  document.getElementById("home-buttons").style.display = "block";
  document.getElementById("guest-buttons").style.display = "block";

  timerInterval = setInterval(() => {
    timerSeconds--;
    let minutes = String(Math.floor(timerSeconds / 60)).padStart(2, "0");
    let seconds = String(timerSeconds % 60).padStart(2, "0");
    document.getElementById("timer").textContent = `${minutes}:${seconds}`;

    if (timerSeconds <= 0) {
      clearInterval(timerInterval);
      nextPeriod();
      if (period < 4) {
        startGame();
      } else {
        document.getElementById("leader").textContent = "Game Over";
        // Tampilkan New Game, sembunyikan Start Game
        document.getElementById("new-game-btn").style.display = "inline-block";
        document.getElementById("start-game-btn").style.display = "none";
      }
    }
  }, 1000);
}

function nextPeriod() {
  if (period < 4) {
    period++;
    document.getElementById("period").textContent = period;

    // reset team fouls setiap period baru
    homeTeamFouls = 0;
    guestTeamFouls = 0;
    document.getElementById("home-team-fouls").textContent = homeTeamFouls;
    document.getElementById("guest-team-fouls").textContent = guestTeamFouls;
  }
}

function addFoul(team, type) {
  if (team === "home") {
    if (type === "personal") {
      homePersonalFouls++;
      document.getElementById("home-personal-fouls").textContent =
        homePersonalFouls;
      if (homePersonalFouls >= 5) {
        alert("Pemain HOME terkena foul out!");
      }
    } else if (type === "team") {
      homeTeamFouls++;
      document.getElementById("home-team-fouls").textContent = homeTeamFouls;
      if (homeTeamFouls >= 5) {
        alert("HOME dalam penalty situation!");
      }
    }
  } else {
    if (type === "personal") {
      guestPersonalFouls++;
      document.getElementById("guest-personal-fouls").textContent =
        guestPersonalFouls;
      if (guestPersonalFouls >= 5) {
        alert("Pemain GUEST terkena foul out!");
      }
    } else if (type === "team") {
      guestTeamFouls++;
      document.getElementById("guest-team-fouls").textContent = guestTeamFouls;
      if (guestTeamFouls >= 5) {
        alert("GUEST dalam penalty situation!");
      }
    }
  }
}
