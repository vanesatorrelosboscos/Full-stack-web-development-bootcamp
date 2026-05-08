const buttonColours = ["red", "blue", "green", "yellow"];
let userClickedPattern = [];
let gamePattern;
let level;

function startGame(){
    level = 0;
    gamePattern = [];

    $(document).one("keypress", function() {
        nextSequence();
        clickHandler();
    });
}

function nextSequence(){
    userClickedPattern = [];
    level++;
    $("#level-title").text("Level " + level);
    
    let randomNumber = Math.floor(Math.random() * 4);
    let randomChosenColour = buttonColours[randomNumber];
    gamePattern.push(randomChosenColour);

    $("#" + randomChosenColour).fadeIn(100).fadeOut(100).fadeIn(100);
    playSound(randomChosenColour);
}

function playSound(name){
    let audio = new Audio(`./sounds/${name}.mp3`);
    audio.play();
}

function clickHandler(){
    $(".btn").on("click", function(){
        if (userClickedPattern.length >= gamePattern.length) {
            return;
        }

        let userChosenColour = $(this).attr("id");
        userClickedPattern.push(userChosenColour);
        playSound(userChosenColour);
        animatePress(userChosenColour);
        
        checkAnswer(userClickedPattern.length - 1); 
    });
}

function animatePress(currentColour){
    $("#" + currentColour).addClass("pressed");
    setTimeout(function(){
        $("#" + currentColour).removeClass("pressed");
    }, 100);
}

function checkAnswer(currentLevel){
    if (gamePattern[currentLevel] === userClickedPattern[currentLevel]) {
        if (userClickedPattern.length === gamePattern.length){
            setTimeout(function () {
                nextSequence();
            }, 1000);
        }

    } else {
        playSound("wrong");
        $("body").addClass("game-over");
        $("#level-title").text("Game Over, Press Any Key to Restart");
        $(".btn").off("click");

        setTimeout(function(){
            $("body").removeClass("game-over");
        }, 200);

        startGame(); 
    }
}

startGame();