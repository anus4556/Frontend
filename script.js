function calculateBmi()
{
    var name=document.getElementById("name").value;
    var weight=document.getElementById("weight").value;
    var height=document.getElementById("height").value;

    fetch('http://localhost:8080/BmiCalc/bmi',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},
        body: 'name='+name +'&weight='+ weight + '&height='+height}).then(response=>response.json())
        .then(data=>{
            document.getElementById("bmiResult").innerHTML="Your BMI is:"+data.bmi;})
            .catch(error=>console.error('Error:',error))
        
    
}