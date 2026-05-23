var productcontainer = document.getElementById("products")
var search = document.getElementById("search")
var productlist = productcontainer.querySelectorAll("div")
search.addEventListener("keyup",function(){
var enteredvalue = event.target.value.toUpperCase()
for(count=0;count<productlist.length;count++)
{
    if(productlist[count].querySelector("p").textContent.toUpperCase().indexOf(enteredvalue)<0)
    {
        productlist[count].style.display="none"
    }
    else{
        productlist[count].style.display="block"
    }
}

})