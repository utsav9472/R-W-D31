let parent = document.getElementById("parent");
let child = document.getElementById("child");
let totalwidth = parent.offsetWidth;
let childwidth = child.offsetWidth;




let timer = setInterval(() => {
    childwidth += 50;
    child.style.width = `${childwidth}px`;
    console.log(childwidth);

    if (childwidth == 500) {
        clearInterval(timer);
        console.log("stop interval");
    }

}, 1000)
