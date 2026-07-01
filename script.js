

let notesBox = document.querySelector(".notesBox");
let btn = document.querySelector(".btn");

btn.addEventListener("click",()=>{
    let p = document.createElement("p");
    p.setAttribute("contenteditable",'true');
      p.className = "inputBox";
      let img = document.createElement("img");
      img.src = 'delete.svg';
      notesBox.appendChild(p).appendChild(img)
})
notesBox.addEventListener("click",(e)=>{
        if(e.target.tagName === "IMG")
        {
             e.target.parentElement.remove();
             storeData();
        }else if(e.target.tagName === "P")
        {
          data = document.querySelectorAll(".inputBox");
          data.forEach(e => {
             e.onkeyup = function(){
           storeData()
          }
          });
         
        }
        
})
document.addEventListener("keydown", (e)=>{
   if(e.target.tagName === "ENTER"){
        document.execCommand("insertLineBreak");
        e.preventDefault();
   }
})

function storeData(){
  localStorage.setItem("data", notesBox.innerHTML);
}
function show(){
  notesBox.innerHTML= localStorage.getItem("data");
}
show();
