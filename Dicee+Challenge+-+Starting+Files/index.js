var ran = Math.floor(Math.random() * 6) + 1;
var ran2 = Math.floor(Math.random() * 6) + 1;

document.querySelector(".img1").setAttribute("src", "./images/dice" + ran + ".png");
document.querySelector(".img2").setAttribute("src", "./images/dice" + ran2 + ".png");

if( ran2 > ran){
    document.querySelector("h1").textContent = "Player 2 wins";
}else if( ran2 < ran){
    document.querySelector("h1").textContent = "Player 1 wins";

}else{
    document.querySelector("h1").innerHTML = "Draw";

}
