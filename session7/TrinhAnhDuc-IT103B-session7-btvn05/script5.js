let players = [
  "P001-Nguyễn Văn A-Thủ môn",
  "P002-Trần Thị B-Hậu vệ",
  "P003-Lê Văn C-Hậu vệ",
  "P004-Phạm Văn D-Tiền vệ",
  "P005-Hoàng Thị E-Tiền đạo",
  "P006-Vũ Minh F-Tiền đạo",
  "P007-Đặng Văn G-Thủ môn"
];

function getAllPositions() {
  let positions = [];

  for (let i = 0; i < players.length; i++) {
    if (typeof players[i] !== "string") continue;

    let parts = players[i].split("-");
    if (parts.length !== 3) continue;

    let position = parts[2];

    if (!positions.includes(position)) {
      positions.push(position);
    }
  }

  return positions;
}

function findPlayersWithLongestName() {
  let longestName = "";

  for (let i = 0; i < players.length; i++) {
    let parts = players[i].split("-");
    if (parts.length !== 3) continue;

    let name = parts[1];

    if (name.length > longestName.length) {
      longestName = name;
    }
  }

  return longestName;
}

function countPlayersStartingWithLetter(letter) {
  if (!letter || typeof letter !== "string") return 0;

  let count = 0;
  let firstChar = letter.toLowerCase();

  for (let i = 0; i < players.length; i++) {
    let parts = players[i].split("-");
    if (parts.length !== 3) continue;

    let name = parts[1];

    if (name[0].toLowerCase() === firstChar) {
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
      (i + 1) + ". Mã: " + parts[0] +
      " | Tên: " + parts[1] +
      " | Vị trí: " + parts[2]
    );
  }
}

console.log("\nCác vị trí trong đội:");
console.log(getAllPositions());

console.log("\nCầu thủ có tên dài nhất:");
console.log(findPlayersWithLongestName());

console.log("\nSố cầu thủ có tên bắt đầu bằng chữ 'V':");
console.log(countPlayersStartingWithLetter("V"));
