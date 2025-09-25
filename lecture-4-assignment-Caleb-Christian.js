//lecture 4 assignment by Christian and Caleb
const prompt = require("prompt-sync")();


//maximum function

function MaxOfNumbers(...numbers)
{
    let max = numbers[0];
    for (const num of numbers)
    {
        //go through each number and check if its higher than the previous maximum
        if (num > max)
        {
            max = num;
        }
    }
    return max;
}

console.log(MaxOfNumbers(1, 20, 15, 20, 1, -10, 7));

function ReverseNum(number)
{
    //convert to number
    number = Number(number);
    //check if number is negative, and store it to assign at the end
    let negative = Math.sign(number);

    //get rid of negative sign for reversal
    number = Math.abs(number);

    //convert to string to then flip as an array
    let numString = number.toString();

    //convert string to array to reverse it
    let characterArray = [...numString];

    //reverse array to flip string
    characterArray.reverse();

    //convert array back to string
    let newNum = characterArray.join("");

    //convert string back to number
    newNum = Number(newNum);

    //reapply negative if necessary
    if(negative === 1) //if positive do nothing
    {
        return newNum;
    }
    else if (negative === -1) //if negative make negative
    {
        return newNum = -newNum;
    }
    else if (negative === 0) //if 0 return 0
    {
        return 0;
    }
    else
    {
        return negative;
    }
}

console.log(ReverseNum(-523234));



//convert string to uppercase
function ConvertToUppercase(text)
{
    let finalString = "";
    for (let i = 0; i < text.length; i++)
    {
        var currentCharCode = text.charCodeAt(i);

        if(currentCharCode >= 97 && currentCharCode <= 122)
        {
            //convert letter to uppercase 
            finalString += String.fromCharCode(currentCharCode - 32);
        }
        else
        {
            //otherwise, keep letter as it
            finalString += text[i];
        }
    }
    return finalString;
}

console.log(ConvertToUppercase("hello world this should be wORKING! 1100110011"));



//switch uppercase and lowercase
function SwapLetterCases(text)
{
    let finalString = "";
    for (let i = 0; i < text.length; i++)
    {
        var currentCharCode = text.charCodeAt(i);

        if(currentCharCode >= 97 && currentCharCode <= 122)
        {
            //convert lowercase to uppercase
            finalString += String.fromCharCode(currentCharCode - 32);
        }
        else if (currentCharCode >= 65 && currentCharCode <= 90)
        {
            //convert uppercase to lowercase
            finalString += String.fromCharCode(currentCharCode + 32);
        }
        else
        {
            //otherwise, keep letter as it
            finalString += text[i];
        }
    }
    return finalString;
}

console.log(SwapLetterCases("UPPERCASE lowercase !! 123"));