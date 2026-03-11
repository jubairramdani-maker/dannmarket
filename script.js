let akun="";
let harga="";

function buy(a,h){

akun=a;
harga=h;

document.getElementById("popup").style.display="flex";

document.getElementById("detail").innerHTML=
"Akun : "+akun+"<br>Harga : Rp"+harga;

}

function closePopup(){

document.getElementById("popup").style.display="none";

}

function checkout(){

let pesan="Halo saya ingin membeli akun Blox Fruit\n\n"+
"Akun : "+akun+"\n"+
"Harga : Rp"+harga;

let link="https://wa.me/6281240617628?text="+encodeURIComponent(pesan);

window.open(link);

}