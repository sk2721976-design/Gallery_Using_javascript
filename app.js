var imgarr = ["https://wallpaperaccess.com/full/9446801.jpg",
              "https://i.dawn.com/primary/2022/11/03174559bfe972e.jpg",
              "https://pakobserver.net/wp-content/uploads/2022/11/FhcRy9uXoAAS5cE.jpg",
              "https://www.probatsman.com/wp-content/uploads/2025/09/Pakistan-Cricket-Team-1.jpg",
              "https://wallpapercave.com/wp/wp7937724.jpg"
]

var image =document.getElementById("img1")
var nextbtn = document.getElementById("btn1")
var prevbtn = document.getElementById("btn2") 
var i=0

function nextbutton(){
    i = i+1
    image.src=imgarr[i]
if(i==imgarr.length-1)
{
   nextbtn.style.display="none"
}
prevbtn.style.display="inline"  
}

function prevbutton()
{
    nextbtn.style.display="inline"
   i=i-1
   image.src=imgarr[i]
   if(i==0){
    prevbtn.style.display="none"
   }
}

