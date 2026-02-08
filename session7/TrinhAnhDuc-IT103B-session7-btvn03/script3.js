let players = [];

let totalPlayers = Number(prompt("Co bao nhieu cau thu can nhap vao doi bong?"));

for (let i = 0; i < totalPlayers; i++) {
  let playerId;
  let isDuplicate;

  do {
    isDuplicate = false;
    playerId = prompt("Nhap ma cau thu thu " + (i + 1) + ":");
    for (let j = 0; j < players.length; j++) {
      if (players[j].split("-")[0] === playerId) {
        isDuplicate = true;
        break;
      }
    }
  } while (!playerId || isDuplicate);

  let playerName;
  do {
    playerName = prompt("Nhap ten cau thu:");
  } while (!playerName);

  let positionChoice;
  let positionText = "";

  do {
    positionChoice = Number(
      prompt("Nhap vi tri (1: Thu mon, 2: Hau ve, 3: Tien ve, 4: Tien dao):")
    );
    if (positionChoice === 1) positionText = "Thu mon";
    else if (positionChoice === 2) positionText = "Hau ve";
    else if (positionChoice === 3) positionText = "Tien ve";
    else if (positionChoice === 4) positionText = "Tien dao";
  } while (positionText === "");

  pushPlayer(playerId, playerName, positionText);
}

printTeamRoster();

function pushPlayer(id, name, position) {
  players.push(id + "-" + name + "-" + position);
}

function printTeamRoster() {
  console.log("Danh sach cau thu:");
  for (let i = 0; i < players.length; i++) {
    let parts = players[i].split("-");
    console.log(
      (i + 1) +
        ". Ma: " +
        parts[0] +
        " | Ten: " +
        parts[1] +
        " | Vi tri: " +
        parts[2]
    );
  }
}
