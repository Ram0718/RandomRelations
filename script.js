let relations = [{
    name: "lover",
    url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVoRlRTHHCCdGDPGrEfbOqr7LHYd_wwZ5aqQ&s"
}, {
    name: "sister/brother",
    url:"https://tse2.mm.bing.net/th/id/OIP.kZ6q90Q5lZ8fxJ5Za2nU3QHaGu?pid=Api&P=0&h=180"
         }, {
    name: "enimies",
    url:"https://in.images.search.yahoo.com/images/view;_ylt=AwrKC_4jveRodxknAwq9HAx.;_ylu=c2VjA3NyBHNsawNpbWcEb2lkAzRjMzEwNmQzZjJkZDA3ZjFmNzY1MDIwMjQ0Yjk4YjY1BGdwb3MDNARpdANiaW5n?back=https%3A%2F%2Fin.images.search.yahoo.com%2Fsearch%2Fimages%3Fp%3Denemies%2Bcartoon%26ei%3DUTF-8%26type%3DE210IN885G0-E210IN885G0%26fr%3Dmcafee%26fr2%3Dsa-gp-search%26tab%3Dorganic%26ri%3D4&w=1560&h=1690&imgurl=thumbs.dreamstime.com%2Fz%2Fvector-illustration-two-enemies-boys-28725695.jpg&rurl=https%3A%2F%2Fcartoondealer.com%2Fillustrations%2Fpg1%2Fenemies.html&size=198KB&p=enemies+cartoon&oid=4c3106d3f2dd07f1f765020244b98b65&fr2=sa-gp-search&fr=mcafee&tt=Enemies+Cartoons%2C+Illustrations+%26+Vector+Stock+Images+-+2114+Pictures+...&b=0&ni=160&no=4&ts=&tab=organic&sigr=rfvSVuuqZOEF&sigb=27VSJUMDXEom&sigi=oa1SJdiAyM_C&sigt=p36n01EmXoBV&.crumb=CVWP8bVS8kp&fr=mcafee&fr2=sa-gp-search&type=E210IN885G0-E210IN885G0"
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

