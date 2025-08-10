const form = document.querySelector("form");
//console.log(form);

form.addEventListener('submit', (e)=>
{
    e.preventDefault();  //preventDefault() is used in JavaScript to stop the default behavior(link navigation, form submission) of an HTML element when an event occurs.
    const height=parseInt(document.querySelector('#height').value);
    const weight=parseInt(document.querySelector('#weight').value);
    const result=document.querySelector('#results');

    if(height === ''|| height <=0 || isNaN(height))
    {
        result.innerHTML=`Please give valid height ${height}`
    }
    else if(weight === '' || weight <=0 || isNaN(weight))
    {
        result.innerHTML=`please give valid weight ${weight}`
    }
    else{
        const bmi = (weight/((height*height)/10000)).toFixed(2);
        result.innerHTML=`<span>Your BMI is ${bmi}</span>`
        const suggestion = document.querySelector('#suggestion')
        if(bmi<18.6)
        {
            suggestion.innerHTML = "Under Weight"
        }
        else if(bmi<24.9)
        {
            suggestion.innerHTML = "Normal"
        }
        else{
            suggestion.innerHTML = "Over Weight"
        }
    } 
})