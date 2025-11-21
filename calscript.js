    let history=[];
    function display(value){
         document.getElementById('main').value+= value;
    }
    function calculation(){
        let result = '';
        try{
            
            history= document.getElementById('main').value; //Here I am Storing the the exp in an array called History which will be concated later
            alert(history);
            result = eval(document.getElementById('main').value);
            }
        catch(error){
            result='error';
        }
            if (result=='Infinity') //This if function is created for handling ivisibility with Zero 
            {
                result = 'Undefined';
                document.getElementById('main').value= result;
            }
            else{
            document.getElementById('main').value= result; 
            }
        alert(result);                  //Testing if the result and expresiion are stored
        const show = history + '=' + result; //storing value in show 
        document.getElementById('history').value+=show + '\n';  //appending value in history
        alert(show);
        
    }
    const cleardisplay = () =>{
        document.getElementById('main').value='';
        
    }
    const cleardigit = () =>{
        let currentV = document.getElementById('main').value;
    document.getElementById('main').value = currentV.slice(0, currentV.length - 1);//Here the main exp which is a string is sliced with-1 and the
                                                                                    //the shortend is sent back
    }
   
function showhistory(){
    var x = document.getElementById("historydisplay");
    if(x.style.display === "none"){
        x.style.display ="block";
    }
    else{
        x.style.display ="none"
    }
}
    // //my notes to be deleted later
    // // tsteps to be followed
    // // For HISTORY --->basically phele expression ko save krna hai before evaluation and uske baad result ko save kro last mai concate the result with the expression--->history basically stores my expression now i have to concate my expression with the result
    // //
    // //next work is to clearing one digit at a time
    // /* for clearing one digit at a time-- we can 
    // it is a string so substract
    // used arrow function for clearing .
    