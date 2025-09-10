// Task 1
let citiesArray = ["New York", "Nashville", "St. Louis", "Houston", "Phoenix"];
citiesArray.forEach(city => console.log(city.toUpperCase()));// Output: NEW YORK NASHVILLE ST. LOUIS HOUSTON PHOENIX

//Task 2
let numbers = [1, 2, 3, 4, 5];
let squares = numbers.map(num => num * num);
console.log(squares); // Output: [1, 4, 9, 16, 25]

// Task 3
let scores = [85, 42, 90, 75, 30, 100];
let highScores = scores.filter(score => score >= 80);
console.log(highScores); // Output: [85, 90, 100]

// Task 4
let favoriteFood = ["Pizza", "Pad Thai", "Burger", "Pasta", "Tacos", "Salad"];
let firstLongFoodName = favoriteFood.find(food => food.length > 4);
let firstLongFoodNameIndex = favoriteFood.findIndex(food => food.length > 4);
console.log(firstLongFoodName); // Output: Pizza   
console.log(firstLongFoodNameIndex); // Output: 0