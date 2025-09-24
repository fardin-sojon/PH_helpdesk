
const Card = ({issu, data, setData}) => {
    const haldleClick = ()=>{
        console.log("Click");

        const currentData = data.find((elem)=>elem.ticketId == issu.ticketId);

        if(currentData.status === "Pending"){
            currentData.status = "Submitted"
        }
        else if(currentData.status === "Submitted"){
            currentData.status = "Reviewed";
        }
    
        const restData = data.filter((elem)=>elem.ticketId != issu.ticketId)

        console.log({currentData, restData});
        setData([currentData, ...restData])
    }


    return (
            <div className="shadow-md rounded-md bg-blue-50 h-full w-full p-4 mb-5">
              <div className="">
                <img className="w-15 rounded-full" src={issu.userImg} alt={issu.requestedBy}/>
              <h3 className="text-xl font-semibold">{issu.requestedBy}</h3>
              </div>
              <div className="flex justify-between">
                <h1 className="text-2xl font-bold flex-1">{issu.subject}</h1>
                <div className="flex gap-2 justify-center items-center text-right">
                    <button className={`cursor-pointer px-3 py-1 shadow rounded-md ${
                      issu.priority === 'High' ? "bg-red-100 text-red-500" : issu.priority === 'Medium' ? "bg-yellow-100 text-yellow-500" : "bg-green-100 text-green-500"
                    }`}>{issu.priority}</button>

                    <button onClick={haldleClick} className={`cursor-pointer px-3 py-1 shadow rounded-md ${
                      issu.status === 'Pending' ? "bg-red-100 text-red-500" : issu.status === 'Submitted' ? "bg-yellow-100 text-yellow-500" : "bg-green-100 text-green-500"
                    }`}>{issu.status}</button>
                </div>
              </div>
              <p className="mt-2">{issu.description}</p>
         </div>

    );
};

export default Card;