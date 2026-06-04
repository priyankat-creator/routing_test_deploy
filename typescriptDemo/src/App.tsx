// import React, { useState } from 'react'

// function App() {
//   const [count,setCount] = useState<number>(0);
//   const incrementHandler = ():void=>{
//     setCount(count + 1)
//   }

//   return (
//     <div>
//       <h1>{count}</h1>
//       <button onClick={incrementHandler}
//       >Increment</button>
      
//     </div>
//   )
// }

// export default App
import React from 'react'

function App() {
let name:string = "datta";

// name= 1987
console.log(typeof name);

let cgpa:number = 8.8

let eligible_intern:boolean = true;

let marks:number = [76,89,87]

let student1:{name:string,rollno:number,eligible:boolean} = {
  name:"priya",
  rollno:987,
  eligible:false
}

let student2:{name:string,rollno:number,eligible:boolean} = {
  name:"priya",
  rollno:987,
  eligible:false
}

// template object--type alias
type Student = {
  name:string,
    rollno:number,
    eligible:boolean
}
const  stu1:Student = {
  name:"priya",
  rollno:987,
  eligible:false
}

const stu2:Student = {
  name:"priya",
  rollno:987,
  eligible:false
}

// type interfaces
interface Student1 {
  name:string,
    rollno:number,
    eligible:boolean
    email ?:string //optional filed

}
let  stu3:Student1 = {
  name:"datta",
  rollno:2498,
  eligible:true
}
//optinal--beffore  accessing--do the preliminary check
// whther  user given that field or not
if(stu3.email !== undefined) {
    stu3.email.includes('@klh.edu.in')
}


interface AddiitonalCourseStu extends Student1{
  no_of_courses_reg:number;

}
const addStu:AddiitonalCourseStu ={
  // 3 + 1 fileds

}
//reopen--doesnt shows  any redeclariton errors, it just adds new fields to the e xisitng object
interface AddiitonalCourseStu{
  eligibilty_satisfied:boolean;
  
}
//union values/types
interface AddiitonalCourseStu{
  mode_teaching:"online" | "offline";
  
}

let  status = "available" | "busy" | "outofoffice"

let empStatus:status = "available"


let id:string|number;

id = "EMP101"

id = 101

if(typeof id === "number")
      id.toFixed(2)
if(typeof id === "string")
  id.toUppercase()

// GENERICS
function displayName(value:string) :string{
  console.log(value)
  return value
}
function displayId(value:number) :number{
  console.log(value)
  return value
}

// with genreics
function display<T>(value:T) :T{
  console.log(value)
  return value
}
display<string>("priya")
display<number>(2498)


  return (
    <div>
      
    </div>
  )
}

export default App
