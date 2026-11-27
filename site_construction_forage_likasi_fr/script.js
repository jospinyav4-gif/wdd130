// Remplacez ce numéro par votre WhatsApp, avec indicatif pays et chiffres uniquement.
const NUMERO_WHATSAPP="000000000000"; // Exemple RDC: 243XXXXXXXXX, sans + ni espaces
const urlWa="https://wa.me/"+NUMERO_WHATSAPP;
document.getElementById("year").textContent=new Date().getFullYear();
const menu=document.getElementById("menu"),nav=document.getElementById("nav");menu.addEventListener("click",()=>nav.classList.toggle("open"));nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
document.getElementById("wa").href=urlWa;document.getElementById("floatwa").href=urlWa;
document.getElementById("form").addEventListener("submit",e=>{e.preventDefault();if(NUMERO_WHATSAPP==="000000000000"){alert("Veuillez d'abord remplacer le numéro WhatsApp dans script.js par votre numéro.");return;}let d=new FormData(e.target);let msg=`Bonjour, je souhaite demander un devis.\nNom: ${d.get("name")}\nTéléphone: ${d.get("phone")}\nService: ${d.get("service")}\nDétails: ${d.get("details")}`;window.open(urlWa+"?text="+encodeURIComponent(msg),"_blank");});