//faili langu kuu
    function updateClock(){
        let currentTime=new Date();
        let currentHours = currentTime.getHours();
        let currentMinutes = currentTime.getMinutes();
        let currentSeconds = currentTime.getSeconds();
        currentHours = (currentHours < 10 ? "0" : "") + currentHours;
        currentMinutes = (currentMinutes < 10 ? "0" : "") + currentMinutes;
        currentSeconds = (currentSeconds < 10 ? "0" : "") + currentSeconds;
        let timeOfDay = currentHours >=12? "PM" : "AM";
        let currentTimeString = `${currentHours} : ${currentMinutes} :${currentSeconds}:${timeOfDay}`;
        document.getElementById("clock").textContent = currentTimeString;
    
}
updateClock();
setInterval(updateClock, 1000);




//kazi ya kuongeza namba au alama kwene skrini ya kuonesha (display)
 function Solve(val){
    let v= document.getElementById('res');
    v.value += val;
 }

 // kazi ya kufuta kila kitu kwenye skrini 
 function Clear(){
    var inp = document.getElementById('res');
    inp.value = '';
 }
 //kazi ya kufuta tarakimu au alamu ya mwisho(backspace / delete)
 function Back() {
    let ev = document.getElementById('res');
    ev.value = ev. value.slice(0, -1);
 }
 // kazi ya hesabu ya square root
 function SquareRoot(){
     let restField = document.getElementById('res');
     try{
        //inatumian Math.sqrt kutafuta square root ya namba iliopo kwenye skrini
        let valueToCalc = eval(restField.value);
        if(valueToCalc < 0){
            restField.value = "Error";
        } else {
            restField.value = Math.sqrt(valueToCalc);
        }
     } catch{
        restField.value = "Error";
     }
 }
 //kazi ya kuchakata na kutowa majibu ya hesabu zote (pamoja na asilimia na mudulus)
 function Result(){
    let num1 = document.getElementById('res').value;
    try{
        //inabadilisha alama ya asilimia(%) kuwa hesabu sahihi ya kugawanya kwa 100
        // mfano: 50 + 10% inakuwa 50 + (50 * 10 / 100) au uwiano wake sahihi
        let processedNum = num1.replace(/(\d+)(%)/g, function(match,p1) {return p1/100;});
        //eval() inafanya hesabu zote za msingi kama +, -, *, /, na modulus (%)
        let num2 = eval(processedNum);
        document.getElementById('res').value = num2;
    } catch{
        document.getElementById('res').value ="Error";
    }
 }
 // kuwezesha mtumiaji kuandika moja kwa moja kupitia keyboard ya ya kompyuta.
 document.addEventListener('keydown', function (event){
    const key = event.key;
    const validKeys = '0123456789+-*/.%';
    if(validKeys.includes(key)){
        Solve(key);
    } else if(key === 'Enter'){
        Result();
    } else if (key === 'Backspace'){
        Back();
    } else if(key.toLowerCase()=== 'c'){
        Clear();
    }

 } );