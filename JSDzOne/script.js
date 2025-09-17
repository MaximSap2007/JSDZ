function taskOne() 
{
    let name = prompt("Введіть своє ім'я:");
    alert("Hello, " + name + "!");

}
const taskTwo = () => 
    {
        let birthYear = prompt("Введіть рік народження:");
        const now = new Date().getFullYear();

        let age = now - birthYear;
        alert("Your age is: " + age);
    }
const taskThree = () =>
    {
        let squareSide = prompt("Введіть довжину сторони квадрата:");
        let perimeter = squareSide * squareSide;
        alert("Периметр квадрата: " + perimeter);
    }
function taskFour() 
{
    let number = prompt("Введіть радіус кола:");
    let area = Math.PI * number * number;
    alert("Площа кола: " + area);
}
function taskFive() 
{
    let s= prompt("Введіть відстань в км:");
    let t= prompt("Введіть час в год:");
    let v = s / t;
    alert("Швидкість: " + v + " км/год");
}
function taskSix() 
{
    let dollar = prompt("Введіть суму в доларах:");
    let eur = 0.92;
    const uah = dollar * eur;
    alert("Сума в євро: " + uah + " EUR");
}
function taskSeven()
{
    let gb = prompt("Введіть об'єм флешки в ГБ:");
    let mb = gb * 1024;
    let fileSize = 820;
    let numberOfFiles = Math.floor(mb / fileSize);
    alert("Кількість файлів, які можна записати: " + numberOfFiles);
}
function taskEight()
{
    let money = prompt("Введіть суму грошей:");
    let price = prompt("Введіть ціну шоколадки:");
    let numberOfChocolates = Math.floor(money / price);
    let change = money % price;
    alert("Кількість шоколадок: " + numberOfChocolates + ", решта: " + change);
}
function taskNine() 
{
    let number = prompt("Введіть тризначне число:");
    let hundreds = Math.floor(number / 100);
    let tens = Math.floor((number % 100) / 10);
    let units = number % 10;
    let reversedNumber = (units * 100) + (tens * 10) + hundreds;
    alert("Перевернуте число: " + reversedNumber);
}
function taskTen() 
{
    let number = prompt("Введіть число:");
    if(number % 2 === 0)
        {
            alert("Число парне.");
        }
    else
        {
            alert("Число непарне.");
        }
}
let task = prompt("Ввдіть номе завдання:");
if (task === "1")
{
    taskOne();
}
else if (task === "2")
{
    taskTwo();
}
else if (task === "3")
{
    taskThree();
}
else if (task === "4")
{
    taskFour();
}
else if (task === "5")
{
    taskFive();
}
else if (task === "6")
{
    taskSix();
}
else if (task === "7")
{
    taskSeven();
}
else if (task === "8")
{
    taskEight();
}
else if (task === "9")
{
    taskNine();
}
else if (task === "10")
{
    taskTen();
}
