// If else Exercise

// 1.Write a js program to find maximum between two numbers.

// var num1=80
// var num2=40

// if(num1>num2){
//     console.log("Num1 is Maximum than Num2", num1)
// }else{
//     console.log("Num2 is Maximum than Num1", num2)
// }

// 2. Write a js program to find maximum between three numbers.

// var num1=310
// var num2=50
// var num3=91

// if(num1>num2){
//     console.log("Num1 is Maximum than Num2 and Num3", num1)
// } else if(num2>num3){
//     console.log("Num2 is Maximum than Num3 and Num1", num2)
// } else{
//     console.log("Num3 is Maximum than Num2 and Num1", num3)
// }

// 3. Write a js program to check whether a number is negative, positive or zero.

// var num=0

// if(num>0){
//     console.log("Number is Positive")
// }else if(num<0){
//     console.log("Number is Negative")
// }else{
//     console.log("It is zero")
// }

// 4. Write a js program to check whether a number is divisible by 5 and 11 or not.
// var num=22

// if(num%5===0){
//     console.log("It is divisible by 5")
// }else if(num%11===0){
//     console.log("It is divisible by 11")
// }else{
//     console.log("It is not divisible by 5 or 11")
// }

// 5. Write a js program to check whether a number is even or odd.

// var num=11

// if(num%2===0){
//     console.log("It is Even Number")
// }else{
//     console.log("It is Odd Number")
//}

// 6. Write a js program to check whether a year is leap year or not.

// var days_in_year=366

// if(days_in_year===365){
//     console.log("It is not a Leap Year")
// }else if(days_in_year===366){
//     console.log("It is a Leap Year")
// }

// 7. Write a js program to check whether a character is alphabet or not.

// / var character = prompt(Enter a character:)
// var vowel

// switch (character) {
//   case 'a':

//   case 'A':
//   case 'e':
//   case 'E':
//   case 'i':
//   case 'I':
//   case 'o':
//   case 'O':
//   case 'u':
//   case 'U':
//     vowel = This character is a vowel
//     break
//   default:
//     vowel = This character is not a vowel
// }

// console.log(vowel)

// 8. Write a js program to input any alphabet and check whether it is vowel or consonant.

// var character = 3

// if (character >= 'a' && character <= 'z' || character >= 'A' && character <= 'Z') {
//   console.log(This is an alphabet)
// } else if (character >= '0' && character <= '9') {
//   console.log(This is a digit)
// } else {
//   console.log(This is a special character)
// }

// 9.

// var char = prompt(Enter an alphabet:)

// if (char >= 'a' && char <= 'z') {
//   console.log(The alphabet is lowercase.)
// } else if (char >= 'A' && char <= 'Z') {
//   console.log(The alphabet is uppercase.)
// } else {
//   console.log(This is not an alphabet.)
// }

// 10.

// var weekNumber = prompt(Enter an alphabet:)
// var weekDay

// switch (weekNumber) {
//   case 1:
//     weekDay = Monday
//     break
//   case 2:
//     weekDay = Tuesday
//     break
//   case 3:
//     weekDay = Wednesday
//     break
//   case 4:
//     weekDay = Thursday
//     break
//   case 5:
//     weekDay = Friday
//     break
//   case 6:
//     weekDay = Saturday
//     break
//   case 7:
//     weekDay = Sunday
//     break
//   default:
//     weekDay = Invalid week number
// }

// console.log(weekDay)

// 11.

// var monthNumber = prompt(Enter an alphabet:)
// var monthDay

// switch (monthNumber) {
//   case 1:
//     monthDay = 31 days
//     break
//   case 2:
//     monthDay = 28 days
//     break
//   case 3:
//     monthDay = 31 days
//     break
//   case 4:
//     monthDay = 30 days
//     break
//   case 5:
//     monthDay = 31 days
//     break
//   case 6:
//     monthDay = 30 days
//     break
//   case 7:
//     monthDay = 31 days
//     break
//   case 8:
//     monthDay = 31 days
//     break
//   case 9:
//     monthDay = 30 days
//     break
//   case 10:
//     monthDay = 31 days
//     break
//   case 11:
//     monthDay = 30 days
//     break
//   case 12:
//     monthDay = 31 days
//     break
//   default:
//     monthDay = Invalid month number
// }

// console.log(monthDay)

// 12.

// var amount = 20
// var notes

// if(amount >= 500) {
//     notes = amount / 500
//     console.log(500: ${notes})
// } else if(amount >= 100) {
//     notes = amount / 100
//     console.log(100: ${notes})
// } else if(amount >= 50) {
//     notes = amount / 50  
//     console.log(50: ${notes})
// } else if(amount >= 20) {
//     notes = amount / 20   
//     console.log(20: ${notes})
// } else if(amount >= 10) {
//     notes = amount / 10   
//     console.log(10: ${notes})
// } else {
//     console.log(Invalid amount)
// }

// 13.

// var angle1 = prompt(Enter first angle:)
// var angle2 = prompt(Enter second angle:)
// var angle3 = prompt(Enter third angle:)

// var sum = angle1 + angle2 + angle3

// if (sum === 180 && angle1 > 0 && angle2 > 0 && angle3 > 0) {
//   console.log(The triangle is valid.)
// } else {
//   console.log(The triangle is not valid.)
// }

// 14.

// var side1 = prompt(Enter first side:)
// var side2 = prompt(Enter second side:)
// var side3 = prompt(Enter third side:)

// if ((side1 + side2 > side3) && (side1 + side3 > side2) && (side2 + side3 > side1)) {
//   console.log(The triangle is valid.)
// } else {
//   console.log(The triangle is not valid.)
// }

// 15.

// var side1 = prompt(Enter first side:)
// var side2 = prompt(Enter second side:)
// var side3 = prompt(Enter third side:)

// if (side1 === side2 && side2 === side3) {
//   console.log(Equilateral triangle.)
// } else if (side1 === side2 || side1 === side3 || side2 === side3) {
//   console.log(Isosceles triangle.)
// } else {
//   console.log(Scalene triangle.)
// }

// 16.

// var a = prompt(Enter coefficient a:)
// var b = prompt(Enter coefficient b:)
// var c = prompt(Enter coefficient c:)

// var discriminant = b * b - 4 * a * c

// if (discriminant > 0) {
//   var root1 = (-b + Math.sqrt(discriminant)) / (2 * a)
//   var root2 = (-b - Math.sqrt(discriminant)) / (2 * a)
//   console.log(Two distinct real roots: ${root1} and ${root2})
// } else if (discriminant === 0) {
//   var root1 = -b / (2 * a)
//   console.log(One real root: ${root1})
// } else {
//   console.log(The roots are complex (not real).)
// }

// 17.

// var costPrice = prompt(Enter the cost price:)
// var sellingPrice = prompt(Enter the selling price:)

// if (sellingPrice > costPrice) {
//   var profit = sellingPrice - costPrice
//   console.log(Profit of ${profit})
// } else if (costPrice > sellingPrice) {
//   var loss = costPrice - sellingPrice
//   console.log(Loss of ${loss})
// } else {
//   console.log(No profit, no loss.)
// }

// 18.

// var physics = prompt(Enter Physics marks:)
// var chemistry = prompt(Enter Chemistry marks:)
// var biology = prompt(Enter Biology marks:)
// var math = prompt(Enter Mathematics marks:)
// var computer = prompt(Enter Computer marks:)

// var total = physics + chemistry + biology + math + computer
// var percentage = (total / 500) * 100

// console.log(Percentage: ${percentage}%)

// if (percentage >= 90) {
//   console.log(Grade A)
// } else if (percentage >= 80) {
//   console.log(Grade B)
// } else if (percentage >= 70) {
//   console.log(Grade C)
// } else if (percentage >= 60) {
//   console.log(Grade D)
// } else if (percentage >= 40) {
//   console.log(Grade E)
// } else {
//   console.log(Grade F)
// }

// 19.

// var basicSalary = prompt(Enter basic salary:)
// var grossSalary, hra, da

// if (basicSalary <= 10000) {
//   hra = basicSalary * 0.20
//   da = basicSalary * 0.80
// } else if (basicSalary <= 20000) {
//   hra = basicSalary * 0.25
//   da = basicSalary * 0.90
// } else {
//   hra = basicSalary * 0.30
//   da = basicSalary * 0.95
// }

// grossSalary = basicSalary + hra + da
// console.log(The gross salary is: ${grossSalary})

// 20.

// var units = prompt(Enter total electricity units consumed:)
// var bill = 0

// if (units <= 50) {
//   bill = units * 0.50
// } else if (units <= 150) {
//   bill = 50 * 0.50 
//   bill += (units - 50) * 0.75 
// } else if (units <= 250) {
//   bill = 50 * 0.50
//   bill += 100 * 0.75
//   bill += (units - 150) * 1.20
// } else {
//   bill = 50 * 0.50
//   bill += 100 * 0.75
//   bill += 100 * 1.20
//   bill += (units - 250) * 1.50
// }

// var surcharge = bill * 0.20
// var totalBill = bill + surcharge

// console.log(Total electricity bill is: Rs. ${totalBill})
