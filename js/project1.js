
var allimg= Array.from(document.querySelectorAll(' figure img'))
var backLight=document.querySelector(".back_light")
var photo=document.querySelector(".ineer_photo")
var index
for( var i=0; i < allimg.length ; i++)
{
    allimg[i].addEventListener('click',function(e){
     backLight.classList.remove('d-none')  
     var selectImg=e.target
     index =allimg.indexOf(selectImg)
     var srcImg=selectImg.getAttribute('src')
     photo.style.backgroundImage=`url(${srcImg})`
    })
    }
     

    var clickLift=document.querySelector('.left')
    clickLift.addEventListener('click',getprev)
    function getprev(){
      index--
      if(index==-1)
      {
        index=allimg.length-1
      }
      var selectImg=allimg[index].getAttribute('src')
      photo.style.backgroundImage=`url(${selectImg})`
    }   
       

        
  
    
    var clickRight=document.querySelector('.right')
    clickRight.addEventListener('click',getNext)
    function getNext(){
         index++
         if(index==allimg.length)
         {
          index=0
         }
      var selectImg=allimg[index].getAttribute('src')
      photo.style.backgroundImage=`url(${selectImg})`
      
    }

    
    var Esc=document.querySelector('.exitClick')

    Esc.addEventListener('click',hideElement)
    function hideElement(){
      backLight.classList.add('d-none')
    }
    

document.addEventListener('keyup',function(e)
{
  
 if(e.code=='ArrowRight')
 {
getNext()
 }
else if(e.code=='ArrowLeft')
{
getprev()
}
else if(e.code=='Escape')
{
  hideElement()
}

})

backLight.addEventListener('click',function(e){
if(e.target==backLight)
{
  hideElement()
}
})