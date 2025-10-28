let display_txt = 0
let display_txt2 = 0
let sumtxt = document.getElementById("display-txt");
let sumtxt2 = document.getElementById("display-txt2");

function add1(){
    display_txt = display_txt + 1;
    sumtxt.textContent = display_txt;
    sumtxt2.textContent = display_txt;
}
function add2(){
    display_txt = display_txt + 2;
    sumtxt.textContent = display_txt;
}
function add3(){
    display_txt = display_txt + 3;
    sumtxt.textContent = display_txt;
}

function add1b(){
    display_txt2 = display_txt2 + 1;
    sumtxt2.textContent = display_txt2;
}
function add2b(){
    display_txt2 = display_txt2 + 2;
    sumtxt2.textContent = display_txt2;
}
function add3b(){
    display_txt2 = display_txt2 + 3;
    sumtxt2.textContent = display_txt2;
}

function refresh(){
    sumtxt.textContent = 0;
}
function refresh2(){
    sumtxt2.textContent = 0;
}