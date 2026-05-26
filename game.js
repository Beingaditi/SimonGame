
var buttonColors=[ "red","blue","green","yellow"];
  var gamepattern=[];
  var userClickedPattern=[];
var started=false;

var level=0;

$(document).keydown(function(){
  if(!started){

     $("#level-title").text(" Level   " + level);
    nextSequence();
    started = true;
  }
});



$(".btn").click(function(){
  var userChosenColour = $(this).attr("id");
userClickedPattern.push(userChosenColour);

playSound(userChosenColour);
 animatePress(userChosenColour);
 checkAnswer(userClickedPattern.length-1);

}

);

function checkAnswer(currentlevel){

if(gamepattern[currentlevel]===userClickedPattern[currentlevel]){

  
  if(gamepattern.length-1 === userClickedPattern.length-1){
   setTimeout(function () {
          nextSequence();
        }, 1000);
    
  }

}
else{
  
  var audio=new Audio("sounds/wrong.mp3");
  audio.play();

  $("body").addClass("game-over");
      
      
      $("#level-title").text("Game Over, Press Any Key to Restart");


      setTimeout(function () {
        $("body").removeClass("game-over");
      }, 200);

      startover();
}

}


function nextSequence(){

userClickedPattern = [];
level++;
$("#level-title").text("Level "+ level);


    var randomnumber=Math.random();
    randomnumber=randomnumber*4;
    randomnumber=Math.floor(randomnumber);
var randomchosencolour=buttonColors[randomnumber];
    
gamepattern.push(randomchosencolour);

$("#"+ randomchosencolour).fadeIn(100).fadeOut(100).fadeIn(100);

 playSound(randomchosencolour);

}


function playSound(name){


 var audio = new Audio("sounds/" + name + ".mp3");
  audio.play();

}

function animatePress(currentcolour){


$("#"+ currentcolour).addClass("pressed");

setTimeout(function(){

  $("#"+ currentcolour).removeClass("pressed");
},100);
}


function startover(){
  level=0;
  started=false;
  gamepattern=[];
}