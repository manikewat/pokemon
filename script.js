
let main = document.getElementById("main");
let arr=["https://i.pinimg.com/236x/57/c9/8b/57c98b86ebe839bab927378abb228fbe.jpg",
"https://i.pinimg.com/736x/8a/44/39/8a4439689a4b1df26491f7e8b257fbe0.jpg",
"https://i.pinimg.com/236x/c8/56/25/c85625768d98db9f19fd8de9f7c675ee.jpg",
"https://i.pinimg.com/236x/0c/5a/a1/0c5aa11f41945bca9b476cd00d05be45.jpg",
"https://i.pinimg.com/236x/84/b7/ec/84b7ec8f89d01aa104a0249e675bc0e6.jpg",
"https://i.pinimg.com/236x/d1/90/ad/d190ad83c9d81d574bfb13eebbee4991.jpg"];
let s="";
for (let i = 1; i <= 85; i++) {
    let r=Math.floor(Math.random()*6);
    s += `<div class="card"><img src=${arr[r]}>
          </div>`;
}
main.innerHTML = s; 

