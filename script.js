async function translateText(){

let text=document.getElementById("text").value;

let source=document.getElementById("source").value;

let target=document.getElementById("target").value;

let response=await fetch(
`https://api.mymemory.translated.net/get?q=${text}&langpair=${source}|${target}`
);

let data=await response.json();

document.getElementById("result").innerText=
data.responseData.translatedText;

}