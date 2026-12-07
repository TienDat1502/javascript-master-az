/**
 * Trong JavaScript, vòng lặp (loop) là một cấu trúc điều khiển dùng để lặp lại một đoạn code nhiều lần.
 * Thường sử dụng khi cần thực hiện một hành động nhiều lần cho đến khi một điều kiện nào đó được thỏa mãn.
 */

//for in dùng để lặp qua các thuộc tính của một đối tượng (object)

let developer = {
    username: 'TienDat',
    age: '19',
    gender: 'male',
    country: 'VietNam',
    hobbies: ['lập trình', 'chơi game', 'xem phim', 'đọc sách']
}

for (let key in developer) {
    console.log(`${key}: ${developer[key]}`);
    
}