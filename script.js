let userScore = 0;
let computerScore = 0;

function playGame() {

    let user = document.getElementById("userChoice")
        .value.toLowerCase().trim();

    let choices = ["rock", "paper", "scissor"];

    let emojis = {
        rock: "✊",
        paper: "✋",
        scissor: "✌️"
    };

    if (!choices.includes(user)) {

        document.getElementById("error").innerHTML =
            "❌ Invalid Input! Please enter rock, paper or scissor.";

        document.getElementById("computer").innerHTML = "";
        document.getElementById("result").innerHTML = "";

        return;
    }

    document.getElementById("error").innerHTML = "";

    let computer = choices[
        Math.floor(Math.random() * 3)
    ];

    document.getElementById("computer").innerHTML =
        emojis[computer] + " " + computer;

    if (user === computer) {

        document.getElementById("result").innerHTML =
            "🤝 It's a Draw!";

    }

    else if (
        (user === "rock" && computer === "scissor") ||
        (user === "paper" && computer === "rock") ||
        (user === "scissor" && computer === "paper")
    ) {

        userScore++;

        document.getElementById("result").innerHTML =
            "🎉 Congratulations! You Win! 🏆";

    }

    else {

        computerScore++;

        document.getElementById("result").innerHTML =
            "😢 Computer Wins! 🤖";

    }

    document.getElementById("userScore").innerHTML = userScore;

    document.getElementById("computerScore").innerHTML =
        computerScore;
}

function resetGame() {

    userScore = 0;
    computerScore = 0;

    document.getElementById("userScore").innerHTML = 0;
    document.getElementById("computerScore").innerHTML = 0;

    document.getElementById("userChoice").value = "";

    document.getElementById("computer").innerHTML =
        "Waiting for your move...";

    document.getElementById("result").innerHTML =
        "🏆 Result appears here";

    document.getElementById("error").innerHTML = "";
}