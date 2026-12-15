let parent = document.getElementById("parent");
let child = document.getElementById("child");
let totalwidth = parent.offsetWidth;
let childwidth = child.offsetWidth;
let percentage = document.getElementById("percentage");

percentage.innerHTML = 0 + "%";




let timer = setInterval(() => {

    childwidth += 50;
    child.style.width = `${childwidth}px`;
    let pcsupper = childwidth / totalwidth;
    let totalpcs = pcsupper * 100 + "%";

    percentage.innerHTML = `${totalpcs}`

    //console.log(childwidth, totalpcs);

    if (childwidth == 500) {
        clearInterval(timer);
        //console.log("stop interval");
    }

}, 1000)
