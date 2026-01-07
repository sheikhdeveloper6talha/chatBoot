let inputBtn = document.getElementById('inputBtn')
let renderDiv = document.getElementById('render')
let askUsres = ['Asslamoalikum' , 'kaise hu tum' , 'me bhi thek hu' ,  'phle y batwo tum kon hu' , 'Acha tu tum ek chatbot hu' , 'acha chalo thek hai phir milte hain']
let replyUsres = ['walikumassalm' , 'me thek ap kaise hu' , 'me tumahri madad kaise karskat hu' ,  'me ek chatbot hu Ai ' , 'g me ek chatbot hun' , 'okay thek hai take care']

let toogle = false
inputBtn.addEventListener('change' , (e)=>{
    for(let i = 0 ; i < askUsres.length ; i++){
        if(e.target.value.toLowerCase() === askUsres[i].toLowerCase()){
            render(i)
        }
       
    }
    e.target.value = ''
})

const render = (index)=>{
renderDiv.innerHTML += `<p style="text-align: left;  background: lightblue;"> <span>${askUsres[index]}</span>  <span>${new Date().toLocaleTimeString()}</span> </p>`


        
setTimeout(()=>{
reply()
},2000)


const reply = ()=>{
    renderDiv.innerHTML += `<p  style="text-align: right;  background: rgb(220, 230, 173);"> <span>${replyUsres[index]}</span>  <span>${new Date().toLocaleTimeString()}</span> </p>`

}
    }


    
