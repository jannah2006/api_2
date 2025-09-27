(async function getApi(){
    var element = await fetch("https://dummyjson.com/products");
    var mohamed = await element.json();
    var ali = mohamed.products;
    var myText = "";
    for(var i=0; i<ali.length; i++){
       var cartoona = `
          <div class="col-md-4 text-center mb-5">
            <img src="${ali[i].images[0]}" class="w-100" style="height:300px">
                 <h4>${ali[i].title}</h4>
                 <h6>${ali[i].category}</h6>
                 <h6>${ali[i].rating}</h6>
                 <h6>${ali[i].price}</h6>
                 </div>
                  `;
             myText = myText + cartoona;
              }
             document.querySelector(".test").innerHTML = myText;
})();