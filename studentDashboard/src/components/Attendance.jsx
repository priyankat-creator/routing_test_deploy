import Note from "./Note";
function Attendance()
{
    const classesHeld = 78;
    const classesAttended = 63;
    const perc = classesAttended / classesHeld * 100;
    // const status = "";
    // if(perc>=75){
    //     status = "Promoted";
    // }
    // else{
    //     status = "Detained";
    // }
    return(
        <div>
            <h2>ATTENDANCE SECTION</h2>
            <p>ATTENDANCE: {perc.toFixed(2)}%</p>
            {/* {Math.round(perc)} */}
            <p>Status:{perc >= 75 ? "Promoted": "Detained"}

                {/* ternary operator as if else not supported inside JSX */}
                
                {/* <p>Your status: {status}</p> */}
            </p>
            <Note />

        </div>
    )

}
export default Attendance