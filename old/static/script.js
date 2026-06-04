let bars = document.querySelectorAll(".bar");
let graph = document.querySelector(".graph");
let scaleX = document.querySelector(".scale-x");
let scaleY = document.querySelector(".scale-y");
let valuesP = document.querySelectorAll(".value");

function drawGraph(values,width,scale,colors,alignment){
    
    let x = Math.round((parseInt(graph.offsetWidth))/bars.length);
    scaleX.textContent = `In X Axis 1cm = ${x}units`;
    scaleY.textContent = `In Y Axis 1cm = ${scale}units`
    if (alignment == "horizontal"){
        graph.style.display = "flex";
        graph.style.alignItems = "flex-end";
        graph.style.justifyContent = "space-evenly";
        bars.forEach((bar,i)=>{
            bar.style.height = `${values[i] * scale}px`;
            bar.style.width = `${width}px`;
            bar.style.backgroundColor = `${colors[i]}`;
            valuesP[i].textContent = values[i];
        })
    }
    else if(alignment == "vertical"){
        graph.style.display = "flex";
        graph.style.flexDirection = "column";
        bars.forEach((bar,i)=>{
            bar.style.width = `${values[i] * scale}px`;
            bar.style.height = `${width}px`;
            bar.style.backgroundColor = `${colors[i]}`;
            valuesP[i].textContent = values[i];
        })
    }
}

colors = ['red','green','blue'];
values = [10,20,30];
scale = 2
drawGraph(values,30,scale,colors,"horizontal")