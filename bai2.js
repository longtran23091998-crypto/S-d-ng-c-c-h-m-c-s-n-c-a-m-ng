let str = "025468";
// Chuyển chuỗi thành mảng các số: [0, 2, 5, 4, 6, 8]
let arr = str.split(""); 
let result2 = [arr[0]]; // Đóng khung phần tử đầu tiên vào mảng kết quả trước

for (let i = 1; i < arr.length; i++) {
    // Kiểm tra số trước (arr[i-1]) và số hiện tại (arr[i]) có cùng chẵn không
    if (arr[i - 1] % 2 === 0 && arr[i] % 2 === 0) {
        result2.push("-", arr[i]); // Nếu cùng chẵn, đẩy dấu '-' rồi mới đẩy số vào
    } else {
        result2.push(arr[i]); // Nếu không, chỉ đẩy số vào bình thường
    }
}

// Nối mảng kết quả lại thành chuỗi bằng .join("") rỗng
console.log("Bài 2 Kết quả:", result2.join("")); 
// Đầu ra: "0-254-6-8"