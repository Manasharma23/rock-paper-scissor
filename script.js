let rocky=document.querySelector(".roc")
let paperi=document.querySelector(".pap")
let scissori=document.querySelector(".sciss")
arr=['rock','paper','scissor']
 // let randomNumber = Math.floor(Math.random() * 3);
let computer = "";
function computers()
{
 let randomNumber = Math.floor(Math.random() * 3);

    computer = arr[randomNumber];
    console.log(`computer choose ${computer}`)
}

let user_final=0
let computer_final=0
rocky.addEventListener("click",()=>{
    d="user choose rock"
    console.log(d)
    user=d.slice(12)

    computers()


    // if (computer==="rock") {
    //     user_final= user_final
        // computer_final = computer_final
    // }
    if(computer==="paper") {
        computer_final += 1
    }
    else if(computer==="rock"){

    }
    else{
        user_final+=1
    }
    prabhu=document.querySelector("h1");
    prabhu.innerText = `User score: ${user_final}
Computer score: ${computer_final}`;






})
paperi.addEventListener("click",()=>{
    d="user choose paper"
    console.log(d)
    user=d.slice(12)

    computers()
    if (computer==="rock") {
        user_final+= 1
        computer_final = computer_final
    }
    else if(computer==="paper") {

    }
    else{
        computer_final+=1
    }
    prabhu=document.querySelector("h1");
    prabhu.innerText = `User score: ${user_final}
Computer score: ${computer_final}`;

})

scissori.addEventListener("click",()=>{
    d="user choose scissor"
    console.log(d)
    user=d.slice(12)
    // console.log(user)
    computers()
    if (computer==="rock") {

        computer_final +=1
    }
    // else if(computer==="paper") {
    else if(computer==="scissor"){

    }
    // }
    else{
        user_final+=1
    }
    prabhu=document.querySelector("h1");
    prabhu.innerText = `User score: ${user_final}
Computer score: ${computer_final}`;

})

