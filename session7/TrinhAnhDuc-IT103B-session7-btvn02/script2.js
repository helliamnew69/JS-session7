let playerIds = ["P001", "P002", "P003", "P004", "P005"];
let playerNames = [
  "Nguyen Van A",
  "Tran Thi B",
  "Le Van C",
  "Pham Van D",
  "Hoang Thi E"
];
let playerJerseyNumbers = [10, 7, 8, 9, 11];

function printTeamRoster() {
  console.log("Danh sach cau thu:");
  for (let i = 0; i < playerIds.length; i++) {
    console.log(
      (i + 1) +
        ". " +
        playerIds[i] +
        " - " +
        playerNames[i] +
        " - So ao: " +
        playerJerseyNumbers[i]
    );
  }
}

function updatePlayerNameAndJersey(playerId, newName, newJerseyNumber) {
  for (let i = 0; i < playerIds.length; i++) {
    if (playerIds[i] === playerId) {
      playerNames[i] = newName;
      playerJerseyNumbers[i] = newJerseyNumber;
      return true;
    }
  }
  return false;
}

printTeamRoster();

let idToUpdate = prompt("Nhap ma cau thu muon cap nhat (vi du: P001):");
let found = false;

for (let i = 0; i < playerIds.length; i++) {
  if (playerIds[i] === idToUpdate) {
    found = true;
    break;
  }
}

if (found) {
  let newName = prompt("Nhap ten moi cho cau thu:");
  let newJersey = Number(prompt("Nhap so ao moi (1-99):"));

  let result = updatePlayerNameAndJersey(idToUpdate, newName, newJersey);

  if (result) {
    console.log("Cap nhat thanh cong!");
    printTeamRoster();
  }
} else {
  console.log("Khong tim thay cau thu voi ma nay!");
}
