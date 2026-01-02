function sendMessage(){
    var div=document.getElementById("div-creater")
    var createElement=document.createElement("p")
    createElement.setAttribute("class","divPara");
    var button=document.createElement("button")
    button.setAttribute("id","deleteButton");
    var buttonValue=document.createTextNode("x")
    button.appendChild(buttonValue)
    createElement.appendChild(button)
    var input=document.getElementById("message").value
    var inputValue=document.createTextNode(input)
    createElement.appendChild(inputValue)
     div.appendChild(createElement)
    document.getElementById("message").value=""

}
