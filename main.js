//1

// let number = parseInt(prompt("Enter the number: "));
// if(number > 0)
// {
//     alert("Положительное")
// }
// else if(number < 0)
// {
//     alert("Отрицательное")
// }
// else if(number == 0)
// {
//     alert("Ноль")
// }
//2

// let age = parseInt(prompt("Enter your age: "));
// if(age >= 0 && age <= 120)
// {
//     alert("Your age is correct!");
// }
// else
// {
//     alert("Your age is incorrect!!!");
// }
//3

// let number = parseInt(prompt("Enter the number: "));
// if(number >= 0)
// {
//     alert("|" + number + "|");
// }
// else
// {
//     alert("|" + (number * (-1)) + "|")
// }
//4
let hours  = parseInt(prompt("Enter the hour: "));
let minutes = parseInt(prompt("Enter the minutes: "));
let seconds  = parseInt(prompt("Enter the seconds: "));
if(hours >= 0 && hours <= 24)
{
    alert("Correct hours");
}
else
{
    alert("InCorrect hours!!!");
}
if(minutes >= 0 && minutes <= 60)
{
    alert("Correct minutes");
}
else
{
    alert("InCorrect minutes!!!");
}
if(seconds >= 0 && seconds <= 60)
{
    alert("Correct seconds");
}
else
{
    alert("InCorrect seconds!!!");
}
//5

let x = parseInt(prompt("Enter x: "));
let y = parseInt(prompt("Enter y: "));
if(x > 0 && y > 0)
{
    alert("1 четверть")
}
else if(x > 0 && y < 0)
{
    alert("4 четверть")
}
else if(x < 0 && y < 0)
{
    alert("3 четверть")
}
else if(x < 0 && y > 0)
{
    alert("2 четверть")
}
else
{
    alert("There is a mistake!")
}

//6

let numberOfMonth = parseInt(prompt("Enter the number of month: "));
switch(numberOfMonth) {

    case 1:
        alert("January");
        break;
    case 2:
        alert("February");
        break;
    case 3:
        alert("March");
        break;
    case 4:
        alert("April");
        break;
    case 5:
        alert("May");
        break;
    case 6:
        alert("June");
        break;
    case 7:
        alert("July");
        break;
    case 8:
        alert("August");
        break;
    case 9:
        alert("September");
        break;
    case 10:
        alert("October");
        break;
    case 11:
        alert("November");
        break;
    case 12:
        alert("December");
        break;
    default:
        alert("There is a mistake!");
}
//8

let number1 = parseInt(prompt("Enter the first number: "));
let number2 = parseInt(prompt("Enter the second number: "));
let biggerNumber = number1 > number2? number1 : number2;
alert(biggerNumber);

//9
let number = parseFloat(prompt("Enter the number: "));
let result = number % 5 == 0? "Кратное 5" : "Не кратное 5";
alert(result);
//10

let planet = prompt("Enter your planet: ");
let planetCheck = planet === "Earth" || planet === "earth"? "Hello,human!" : "Hello,alien!";
alert(planetCheck);