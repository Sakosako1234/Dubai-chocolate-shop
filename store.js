let items = [
     ["Dubai Chocolate Bar", 20 ] ,
     ["Dubai Chocolate Labubu", 50] ,
     ["Dubai Chocolate Strawberries", 30] ,
     ["Dubai Chocolate Donut", 20] ,
     ["Dubai Chocolate Matcha Latte", 30] ,
     ["Dubai Chocolate Crepe", 30] ,
     ["Dubai Chocolate Slime", 10] ,
     ["Dubai Chocolate Shampoo", 15] ,
]
let footcart = document.getElementById("footcart").innerHTML
function dbb(){
    document.getElementById("listing").innerHTML += "<h5>" + items[0][0] + "</h5>"
    document.getElementById("footcart").innerHTML += "<h5 class='othercart'>" + items[0][0] + " is $" + items[0][1] + "</h5>"
    let total = items[0][1]
    let total2 = Number(document.getElementById("total").innerHTML)
    document.getElementById("total").innerHTML = eval(total2+total)
    let smalltotal = Number(document.getElementById("smalltotal").innerHTML)
    document.getElementById("smalltotal").innerHTML =  eval(smalltotal+total)

}
function dbl(){
    document.getElementById("listing").innerHTML += "<h5>" + items[1][0] + "</h5>"
    document.getElementById("footcart").innerHTML += "<h5 class='othercart'>" + items[1][0] + " is $" + items[1][1] + "</h5>"
    let total = items[1][1]
    let total2 = Number(document.getElementById("total").innerHTML)
    document.getElementById("total").innerHTML= eval(total2+total)
    let smalltotal = Number(document.getElementById("smalltotal").innerHTML)
    document.getElementById("smalltotal").innerHTML =  eval(smalltotal+total)

}
function dbs(){
    document.getElementById("listing").innerHTML += "<h5>" + items[2][0] + "</h5>"
    document.getElementById("footcart").innerHTML += "<h5 class='othercart'>" + items[2][0] + " is $" + items[2][1] + "</h5>"
    let total = items[2][1]
    let total2 = Number(document.getElementById("total").innerHTML)
    document.getElementById("total").innerHTML= eval(total2+total)
    let smalltotal = Number(document.getElementById("smalltotal").innerHTML)
    document.getElementById("smalltotal").innerHTML =  eval(smalltotal+total)

}
function dbd(){
    document.getElementById("listing").innerHTML += "<h5>" + items[3][0] + "</h5>"
    document.getElementById("footcart").innerHTML += "<h5 class='othercart'>" + items[3][0] + " is $" + items[3][1] + "</h5>"
    let total = items[3][1]
    let total2 = Number(document.getElementById("total").innerHTML)
    document.getElementById("total").innerHTML= eval(total2+total)
    let smalltotal = Number(document.getElementById("smalltotal").innerHTML)
    document.getElementById("smalltotal").innerHTML =  eval(smalltotal+total)

}
function dbml(){
    document.getElementById("listing").innerHTML += "<h5>" + items[4][0] + "</h5>"
    document.getElementById("footcart").innerHTML += "<h5 class='othercart'>" + items[4][0] + " is $" + items[4][1] + "</h5>"
    let total = items[4][1]
    let total2 = Number(document.getElementById("total").innerHTML)
    document.getElementById("total").innerHTML= eval(total2+total)
    let smalltotal = Number(document.getElementById("smalltotal").innerHTML)
    document.getElementById("smalltotal").innerHTML =  eval(smalltotal+total)

}
function dbc(){
    document.getElementById("listing").innerHTML += "<h5>" + items[5][0] + "</h5>"
    document.getElementById("footcart").innerHTML += "<h5 class='othercart'>" + items[5][0] + " is $" + items[5][1] + "</h5>"
    let total = items[5][1]
    let total2 = Number(document.getElementById("total").innerHTML)
    document.getElementById("total").innerHTML= eval(total2+total)
    let smalltotal = Number(document.getElementById("smalltotal").innerHTML)
    document.getElementById("smalltotal").innerHTML =  eval(smalltotal+total)

}
function dbsl(){
    document.getElementById("listing").innerHTML += "<h5>" + items[6][0] + "</h5>"
    document.getElementById("footcart").innerHTML += "<h5 class='othercart'>" + items[6][0] + " is $" + items[6][1] + "</h5>"
    let total = items[6][1]
    let total2 = Number(document.getElementById("total").innerHTML)
    document.getElementById("total").innerHTML= eval(total2+total)
    let smalltotal = Number(document.getElementById("smalltotal").innerHTML)
    document.getElementById("smalltotal").innerHTML =  eval(smalltotal+total)

}
function dbsh(){
    document.getElementById("listing").innerHTML += "<h5>" + items[7][0] + "</h5>"
    document.getElementById("footcart").innerHTML += "<h5 class='othercart'>" + items[7][0] + " is $" + items[7][1] + "</h5>"
    let total = items[7][1]
    let total2 = Number(document.getElementById("total").innerHTML)
    document.getElementById("total").innerHTML= eval(total2+total)
    let smalltotal = Number(document.getElementById("smalltotal").innerHTML)
    document.getElementById("smalltotal").innerHTML =  eval(smalltotal+total)

}
function clearcart(){
    document.getElementById("listing").innerHTML = ""
    document.getElementById("footcart").innerHTML = ""
    document.getElementById("total").innerHTML = ""
    document.getElementById("smalltotal").innerHTML = ""
}