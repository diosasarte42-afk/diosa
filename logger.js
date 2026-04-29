let attempt = 0;

const intervalid = setInterval(()=>{
    console.log("Attempt count")
    attempt ++;

    if (attempt === 4){

        clearInterval(intervalid);

    }
},3000);