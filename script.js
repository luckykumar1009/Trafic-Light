let x = document.querySelector("#stop");
let y = document.querySelector("#ready");
let z = document.querySelector("#go");

let a = document.querySelector("#btn1");
a.onclick = () => {
  console.log("Button clicked");
  y.style.animationName = "a";
  z.style.animationName = "a";
  y.style.backgroundColor = "yellow";
  z.style.backgroundColor = "green";
  x.style.animationName = "blink1";
  x.style.animationPlayState = "running";
};

let b = document.querySelector("#btn2");
b.onclick = () => {
  console.log("Button clicked");
   
  x.style.animationName = "a";
  z.style.animationName = "a";
  x.style.backgroundColor = "red";
  z.style.backgroundColor = "green";
  y.style.animationName = "blink2";
  y.style.animationPlayState = "running";
};

let c = document.querySelector("#btn3");
c.onclick = () => {
  console.log("Button clicked");

  x.style.animationName = "a";
  y.style.animationName = "a";
  x.style.backgroundColor = "red";
  y.style.backgroundColor = "yellow";
  z.style.animationName = "blink3";
  z.style.animationPlayState = "running";
};

let d = document.querySelector("#reset");
d.onclick = () => {
  console.log("Button clicked");

  x.style.animationName = "a";
  y.style.animationName = "a";
  z.style.animationName = "a";
};
