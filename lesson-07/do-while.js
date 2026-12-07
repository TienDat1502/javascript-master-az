/**
 * Trong JavaScript, vòng lặp (loop) là một cấu trúc điều khiển dùng để lặp lại một đoạn code nhiều lần.
 * Thường sử dụng khi cần thực hiện một hành động nhiều lần cho đến khi một điều kiện nào đó được thỏa mãn.
 */

//do while giống như while, nhưng đoạn mã sẽ được thực hiện ít nhất 1 ần trước khi điều kiện được kiểm tra

let i = 0
do {
    console.log(`${i}`);
    i++
}while (i < 11)