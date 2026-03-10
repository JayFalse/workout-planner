const boxes = document.querySelectorAll(".box")

boxes.forEach(box => {

const id = box.dataset.id

if(localStorage.getItem(id)){
box.classList.add("done")
}

box.addEventListener("click", () => {

box.classList.toggle("done")

if(box.classList.contains("done")){
localStorage.setItem(id,"done")
}else{
localStorage.removeItem(id)
}

updateChart()

})

})

function countWorkouts(){

const days = ["mon","tue","wed","thu","fri","sat","sun"]

return days.map(day=>{
let count = 0

document.querySelectorAll(`.box[data-id^="${day}"]`).forEach(box=>{
if(box.classList.contains("done")){
count++
}
})

return count
})

}

const ctx = document.getElementById("progressChart")

const chart = new Chart(ctx,{
type:"bar",
data:{
labels:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],
datasets:[{
label:"Workouts Completed",
data:countWorkouts()
}]
}
})

function updateChart(){
chart.data.datasets[0].data = countWorkouts()
chart.update()
}