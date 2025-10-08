let relations = [{
    name: "lover",
    url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVoRlRTHHCCdGDPGrEfbOqr7LHYd_wwZ5aqQ&s"
}, {
    name: "sister/brother",
    url:"https://tse2.mm.bing.net/th/id/OIP.kZ6q90Q5lZ8fxJ5Za2nU3QHaGu?pid=Api&P=0&h=180"
         }, {
    name: "enimies",
    url:"https://tse3.mm.bing.net/th/id/OIP.9pDcKhoyphDZaEo6EJ1mUQHaDt?pid=Api&P=0&h=180"
      }, 
{
    name: "wife/hasband",
    url:"https://tse1.mm.bing.net/th/id/OIP.D3PwHvJpWqCuUt3lH99eUgHaD8?pid=Api&P=0&h=180"
  }]

  
  function submitNames(){
    let imag=document.getElementById("imag");
  let  rname=document.getElementById("rname");
  let name1=document.getElementById("name1");
  let name2=document.getElementById("name2");
    if(name1.value==""||name2.value==""){
      alert("Enter The Valid Names");
      return;
    }
      
    let count=0;
  let time=setInterval(function(){
    let random=Math.floor(Math.random()*relations.length);
    imag.src=relations[random].url;
    rname.textContent=relations[random].name;
     count++;
     if(count==50){
      clearInterval(time);
      count=0;
     }
  },100)
  
  }

