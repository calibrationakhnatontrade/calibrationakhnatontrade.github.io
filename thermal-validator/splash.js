/* opening the program (not a reload) starts on the company logo, then the home page */
(function(){var sp=document.getElementById("akhSplash"),live=false;try{live=sessionStorage.getItem("atv.live")==="1";sessionStorage.setItem("atv.live","1")}catch(e){}if(live){sp.remove();return}setTimeout(function(){sp.classList.add("out");setTimeout(function(){sp.remove()},450)},1800)})();
