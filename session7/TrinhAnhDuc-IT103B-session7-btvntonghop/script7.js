let players = [];
let goals = [];

/* ========== FUNCTION ========== */

function addPlayer(name, goal) {
  if (!name || name.trim() === "") {
    console.log("Tên cầu thủ không hợp lệ");
    return;
  }

  if (isNaN(goal) || goal < 0) {
    console.log("Số bàn thắng không hợp lệ");
    return;
  }

  players.push(name);
  goals.push(goal);

  console.log("=> Đã thêm " + name + " thành công.");
}

function showSquad() {
  if (players.length === 0) {
    console.log("Danh sách đội bóng đang trống.");
    return;
  }

  console.log("Danh sách đội hình:");
  for (let i = 0; i < players.length; i++) {
    console.log(
      (i + 1) + ". " + players[i] + " - " + goals[i] + " bàn"
    );
  }
}

const getTotalGoals = function () {
  let total = 0;
  for (let i = 0; i < goals.length; i++) {
    total += goals[i];
  }
  return total;
};

function findMostGoals(goalsArray) {
  if (goalsArray.length === 0) return null;

  let max = goalsArray[0];
  for (let i = 1; i < goalsArray.length; i++) {
    if (goalsArray[i] > max) {
      max = goalsArray[i];
    }
  }
  return max;
}

/* ========== MAIN PROGRAM ========== */

while (true) {
  let choice = prompt(
    "--- QUẢN LÝ ĐỘI BÓNG ---\n" +
    "1. Nhập cầu thủ mới\n" +
    "2. Xem danh sách đội hình\n" +
    "3. Xem thành tích toàn đội\n" +
    "4. Tìm Vua phá lưới\n" +
    "0. Thoát\n\n" +
    "Nhập lựa chọn của bạn:"
  );

  if (choice === null) break;

  switch (choice) {
    case "1": {
      let name = prompt("Nhập tên cầu thủ:");
      let goalInput = prompt("Nhập số bàn thắng:");
      let goal = Number(goalInput);

      addPlayer(name, goal);
      break;
    }

    case "2":
      showSquad();
      break;

    case "3": {
      let total = getTotalGoals();
      console.log("=> Tổng số bàn thắng của cả đội là: " + total + " bàn.");
      break;
    }

    case "4": {
      let maxGoals = findMostGoals(goals);

      if (maxGoals === null) {
        console.log("Chưa có dữ liệu cầu thủ.");
        break;
      }

      let index = goals.indexOf(maxGoals);
      console.log(
        "=> Vua phá lưới hiện tại: " +
        players[index] +
        " - " +
        maxGoals +
        " bàn."
      );
      break;
    }

    case "0":
      console.log("Thoát chương trình. Hẹn gặp lại!");
      break;

    default:
      console.log("Lựa chọn không hợp lệ, vui lòng nhập lại.");
  }

  if (choice === "0") break;
}
