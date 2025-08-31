

document.body.addEventListener('click' , (event) =>
{
    const circle =   document.createElement('div');
    circle.className = 'circle' ; 
    

  const colors = ["#FF5733","#3357FF","#F1C40F","#9B59B6","#E67E22","#2ECC71","#1ABC9C","#3498DB","#E74C3C","pink","brown","indigo","cyan","lime"];

  const text = ["Hi " , "DSA " , "WEB" , "Hello" , "Cpp" , "welcome "];

    const x = event.clientX ;
    const y  = event.clientY ;
    circle.style.left = `${x - 25}px` ;
    circle.style.top = `${y - 25}px` ;
    const randomcolor = colors[Math.floor(Math.random() * colors.length)];

    circle.style.backgroundColor = randomcolor ;
    randomtext = text[Math.floor(Math.random() * text.length)]
    circle.textContent = randomtext ;

    document.body.appendChild(circle);

    setTimeout(() =>
    {
        circle.remove();
    } , 5000)

})