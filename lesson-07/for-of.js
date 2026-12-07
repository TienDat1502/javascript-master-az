/**
 * Trong JavaScript, vòng lặp (loop) là một cấu trúc điều khiển dùng để lặp lại một đoạn code nhiều lần.
 * Thường sử dụng khi cần thực hiện một hành động nhiều lần cho đến khi một điều kiện nào đó được thỏa mãn.
 */

// for of dùng để lặp qua các giá trị của một iterable object ( những đối tượng có thể lặp lại), phổ biến như Array, stirng,...

let colors = ['red', 'green', 'blue', 'yellow', 'purple']
for (let color of colors) {
    console.log(`color: ${color}`);
    
}