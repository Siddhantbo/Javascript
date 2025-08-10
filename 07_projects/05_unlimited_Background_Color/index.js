//we have to genrate random color

const randomColor = function()
{
    const hex = '0123456789ABCDEF';
    let color = '#';

    for(let i=0;i<6;i++)
    {
        color +=hex[Math.floor(Math.random()*16)];
    }
    return color;
};
const changeColor = function()
    {
        document.body.style.backgroundColor=randomColor();
    }
//console.log(randomColor());
let intervalID;
const startChangingColor = function()
{
    
    if(!intervalID)
    {
      intervalID= setInterval(changeColor,1000);
    }
   
}
const stopChangingColor = function()
{
  clearInterval(intervalID);
  intervalID = null;
}
document.querySelector('#start').addEventListener('click',startChangingColor);
document.querySelector('#stop').addEventListener('click',stopChangingColor);
