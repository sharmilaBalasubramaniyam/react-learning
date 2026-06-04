//import Student from "./Student";
import {useState} from "react";

function App(){
  const name="Sharmila Balasubramaniyam";
  function showMessage(){
    alert("Thanking you for filling you details");
  }
  const[count,setCount]=useState(0);
  return(
    <div>
      <h2>{name}</h2>
      <h4>Hi, I'm new to the react now only i try to start hands-on practice in the react</h4>
      <h2>My Personal Details and Educational Details</h2>
      <h3>Name: Sharmila B</h3>
      <h3>Age: 21</h3>
      <h3>Email: sharmilab2603@gmail.com</h3>
      <h3>Mobile Number: 9894143401</h3>
      <h3>Father Name: Balasubramaniyam M</h3>
      <h3>Mother Name: Indhira B</h3>
      <h3>College Name: Nandha Engineering College</h3>
      <h3>College Location: Perundurai, Erode.</h3>
      <h3>Degree: B.E</h3>
      <h3>Specialization: Computer Science and Engineering</h3>
      <h4>Count: {count}</h4>
      <button 
        onClick={()=>{
          setCount(count+1);
          showMessage();
         }}>
         Click Me
         </button>
      <h4>To Save your Details</h4>
    </div>
    
  );
}
export default App;

