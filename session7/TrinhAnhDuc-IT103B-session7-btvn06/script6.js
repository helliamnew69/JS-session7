let players = [
  "P001-Nguyễn Văn A-Thủ môn",
  "P002-Trần Thị B-Hậu vệ",
  "P003-Lê Văn C-Hậu vệ",
  "P004-Phạm Văn D-Tiền vệ",
  "P005-Hoàng Thị E-Tiền đạo",
  "P006-Vũ Minh F-Tiền đạo",
  "P007-Đặng Văn G-Thủ môn"
];

function getShortestPlayerName() {
  let shortestName = null;

  for (let i = 0; i < players.length; i++) {
    if (typeof players[i] !== "string") continue;

    let parts = players[i].split("-");
    if (parts.length !== 3) continue;

    let name = parts[1];

    if (shortestName === null || name.length < shortestName.length) {
      shortestName = name;
    }
  }

  return shortestName;
}

function countPlayersWithPositionLengthGreaterThan(length) {
  if (typeof length !== "number" || length < 0) return 0;

  let count = 0;

  for (let i = 0; i < players.length; i++) {
    if (typeof players[i] !== "string") continue;

    let parts = players[i].split("-");
    if (parts.length !== 3) continue;

    let position = parts[2];

    if (position.length > length) {
      count++;
    }
  }

  return count;
}


console.log("Danh sách cầu thủ:");
for (let i = 0; i < players.length; i++) {
  let parts = players[i].split("-");
  if (parts.length === 3) {
    console.log(
      (i + 1) +
        ". Mã: " + parts[0] +
        " | Tên: " + parts[1] +
        " | Vị trí: " + parts[2]
    );
  }
}

console.log("\nTên cầu thủ ngắn nhất:");
console.log(getShortestPlayerName());

console.log("\nSố cầu thủ có tên vị trí dài hơn 7 ký tự:");
console.log(countPlayersWithPositionLengthGreaterThan(7));
