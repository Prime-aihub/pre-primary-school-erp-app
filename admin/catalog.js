console.log("Catalog Manager Loaded");

document
.getElementById("productForm")
.addEventListener("submit",(e)=>{

e.preventDefault();

const name =
document.getElementById("productName").value;

alert(
`Product Added Successfully

${name}

Now visible in Parent Marketplace`
);

});

document
.querySelectorAll(".edit-btn")
.forEach(btn=>{

btn.addEventListener("click",()=>{

alert("Edit Product");

});

});

document
.querySelectorAll(".delete-btn")
.forEach(btn=>{

btn.addEventListener("click",()=>{

if(confirm("Delete Product?")){

alert("Product Deleted");

}

});

});