const number = document.getElementById("number");
const check = document.getElementById("check");
const answer = document.getElementById("answer");
const inputSec = document.getElementById("input-sec");

let actNum = Math.floor(Math.random() * 10) + 1;
let cnt = 3;

check.addEventListener("click", () => {
    const guessNum = Number(number.value);

    if (number.value === "") {
        answer.textContent = "Please enter a number";
        answer.classList.add("show");
        return;
    }

    if (cnt > 0) {
        cnt--;

        // LOST
        if (cnt === 0 && guessNum !== actNum) {
            answer.innerHTML = `
                ❌ YOU LOST! <br>
                The correct answer was <b>${actNum}</b><br><br>
                <button id="restart">Restart</button>
            `;
            answer.classList.add("show");
            inputSec.style.display = "none";
            return;
        }

        // WON
        if (guessNum === actNum) {
            answer.innerHTML = `
                🎉 YOU WON! <br>
                The correct answer was <b>${actNum}</b><br><br>
                <button id="restart">Restart</button>
            `;
            answer.classList.add("show");
            inputSec.style.display = "none";
        }
        // TOO LOW
        else if (guessNum < actNum) {
            answer.innerHTML = `
                ⬇️ Too Low! <br>
                Guesses left: <b>${cnt}</b>
            `;
            answer.classList.add("show");
        }
        // TOO HIGH
        else {
            answer.innerHTML = `
                ⬆️ Too High! <br>
                Guesses left: <b>${cnt}</b>
            `;
            answer.classList.add("show");
        }
    }
});

// Restart (event delegation)
answer.addEventListener("click", (e) => {
    if (e.target.id === "restart") {
        number.value = "";
        answer.innerHTML = "";
        answer.classList.remove("show");
        actNum = Math.floor(Math.random() * 10) + 1;
        cnt = 3;
        inputSec.style.display = "flex";
    }
});


// const number = document.getElementById("number");
// const check = document.getElementById("check");
// const answer = document.getElementById("answer");

// let actNum = Math.floor(Math.random() * 10) + 1;
// let cnt = 3;

// check.addEventListener("click", () => {
//     const guessNum = Number(number.value);
//     if (number.value === "") {
//         answer.textContent = "Please Enter a Number";
//         return;
//     }
//     if (cnt > 0) {
//         cnt = cnt - 1;
//         if (cnt == 0 && guessNum != actNum) {
//             answer.innerHTML = `
//                 YOU LOST! The correct answer is ${actNum}
//                 <br><br>
//                 <button id='restart' >Restart</button>
//                 `;
//             document.getElementById('input-sec').style.display = 'none';
//             return;
//         }

//         if (guessNum === actNum) {
//             answer.innerHTML = `
//                 YOU WON! The correct answer is ${actNum}<br><br>
//                 <button id='restart' >Restart</button>
//                 `;
//             document.getElementById('input-sec').style.display = 'none';
//         } else if (guessNum < actNum) {
//             answer.innerHTML = `
//                 You are left with ${cnt} guess <br><br>
//                 You Gussed it too Low
//                 `;
//         } else {
//             answer.innerHTML = `
//                 You are left with ${cnt} guess <br><br>
//                 You Gussed it too High`;
//         }
//     } 
// });

// answer.addEventListener("click", (e) => {
//     if (e.target.id === "restart") {
//         number.value = "";
//         answer.innerHTML = "";
//         actNum = Math.floor(Math.random() * 10) + 1;
//         cnt = 3;
//         document.getElementById('input-sec').style.display = 'block';
//     }
// });
