function toJson(){
    var products=new Array();
    products[0] = new Object();
    products[0]["id"] = document.forms["jsonForm"].productId1.value;
    products[0]["quantity"] = document.forms["jsonForm"].productQuantity1.value;
    
    products[1] = new Object();
    products[1]["id"] = document.forms["jsonForm"].productId2.value;
    products[1]["quantity"] = document.forms["jsonForm"].productQuantity2.value;

    var basket=new Object();
    basket.externalWebsite=document.forms["jsonForm"].externalSite.value;
    basket.items=products;
    
    console.log("https://www.decathlon.fr/externalBasket?basket="+encodeURIComponent(JSON.stringify(basket)));
    document.forms["jsonForm"].action="https://www.decathlon.fr/externalBasket?basket="+encodeURIComponent(JSON.stringify(basket));

    return true;
}