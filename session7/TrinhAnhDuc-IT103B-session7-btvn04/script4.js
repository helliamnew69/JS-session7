let players = [
  "P001-Nguyễn Văn A-Thủ môn",
  "P002-Trần Thị B-Hậu vệ",
  "P003-Lê Văn C-Hậu vệ",
  "P004-Phạm Văn D-Tiền vệ",
  "P005-Hoàng Thị E-Tiền đạo",
  "P006-Vũ Minh F-Tiền đạo",
  "P007-Đặng Văn G-Thủ môn"
];

printTeamRoster(players);

let countResult = countPlayerByPosition(players);
console.log("So luong cau thu theo vi tri:");
for (let position in countResult) {
  console.log(position + ": " + countResult[position]);
}

console.log("Doi bong co thu mon khong? " + hasGoalkeeper(players));

function printTeamRoster(players) {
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

function countPlayerByPosition(players) {
  let result = {};
  for (let i = 0; i < players.length; i++) {
    let position = players[i].split("-")[2];
    if (result[position] === undefined) {
      result[position] = 1;
    } else {
      result[position]++;
    }
  }
  return result;
}

function hasGoalkeeper(players) {
  for (let i = 0; i < players.length; i++) {
    if (players[i].split("-")[2] === "Thủ môn") {
      return true;
    }
  }
  return false;
}
