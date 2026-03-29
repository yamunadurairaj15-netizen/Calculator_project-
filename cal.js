function add(value){
    document.getElementById(`display`).value+=value;
}
function erase(){
    document.getElementById(`display`).value=``;
}
function del(){
    let display=document.getElementById(`display`);
    display.value=display.value.slice(0,-1);
}
function result(){
    try{
        let result=eval(document.getElementById(`display`).value);
        document.getElementById(`display`).value=result;
    }
    catch{
        document.getElementById(`display`).value=`Error`;
    }
}


