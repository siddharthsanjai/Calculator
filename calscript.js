
    function display(value){
         document.getElementById('main').value+= value;

    }
    function calculation(){
        let result = '';
        try{
            result = eval(document.getElementById('main').value);
            console.log(result)
            }
        catch(error){
            result='error'
        }
        if (result=='Infinity')
        {
            document.getElementById('main').value= 'Undefined'
        }
        else{
           document.getElementById('main').value= result; 
        }
        
        
    }
    function cleardisplay(){
        document.getElementById('main').value='';
        
    }
    function cleardigit(){
        document.getElementById('main').value-=value;
    }
    function history(){
        
    }