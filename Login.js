const name=document.querySelector("#e");
const psd=document.querySelector("#p");
let submit=document.querySelector("#btn");

let uname="Yeshwanth";
let password="12345678";


submit.addEventListener(("click"),()=>
{
    if(name.value==="" && psd.value==="")
    {
        alert("Username and Password Should not be Empty");
    }
    else if(name.value==="")
    {
        alert("username should not be Empty");
    }
    else if(psd.value==="")
    {
        alert("Password should not be Empty");
    }
    else if(name.value!=uname)
    {
        alert("Check the Username");
    }
    else if(psd.value!=password)
    {
        alert("Check the Password");
    }
    else
    {
        window.location.href="C:/Users/Yeshwanth/OneDrive/Documents/FULL STACK/JavaScript/Game/bookCricket/Main.html"
    }
})


