let input = document.getElementById('input');
let btn = document.getElementById("btn");
let wrong = document.querySelector('.wrong');
let guesses = document.getElementById("guesses");

let answer = Math.floor(Math.random()*100) + 1; // randomly number take between 1 to 100

let numguess = 0;

btn.addEventListener("click", ()=>{
    guessNumber();
})

function guessNumber(){
    if(input.value <1 || input.value > 100 || isNaN(input.value)){
        wrong.innerHTML = "Enter Between 1 to 100";
    }else {
        numguess++;
        guesses.innerHTML = "No. of guess : "+ numguess;

        if(input.value > answer){
            wrong.innerHTML = "You Guess too High";
            input.value="";
        }else if(input.value < answer){
            wrong.innerHTML = "You Guess too low";
            input.value="";
        }else{
            wrong.innerHTML = "Congratulation!! You Guess the Correct answer";
        }
    }
}