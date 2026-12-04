function omikuji() {
 var omikuji=new Array("大吉","吉","中吉","小吉","末吉","凶","大凶");
var number=Math.random();
var number=Math.floor(number*7);
var message=omikuji[number];
var object=document.getElementById("omikuji");
object.innerText=message;
}

const btn=document.getElementById("omikujibutton");

function omikujiDraw() {
btn.innerText="おみくじを引く";
btn.style.backgroundColor="white";
}

function omikujiReset() {
btn.innerText="おみくじ";
btn.style.backgroundColor="brown";
}
btn.addEventListener('mouseenter', omikujiDraw);
btn.addEventListener('mouseleave', omikujiReset);
