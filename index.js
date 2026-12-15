let image1 = document.getElementById("img1");
let image2 = document.getElementById("img2");
let btn = document.getElementById("btn");

btn.addEventListener("click", () => {
    let temp = image1.src;
    image1.src = image2.src;
    image2.src = temp;
})