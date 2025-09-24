import { use, useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Container from "./components/Container";
import Toggles_Btns from "./components/Toggles_Btns";
import CountBox from "./components/CountBox";
import Card from "./components/Card";


const fetchIssues = async () => {
  const res = await fetch("/data.json");
  return res.json();
};
const fetchPromise = fetchIssues();

const App = () => {
  const initialData = use(fetchPromise);
  const [data, setData] = useState(initialData)
  // console.log(data);

  const [toggle, setToggle] = useState("All");
console.log({toggle});

  const filterData = toggle === "All"? data : data.filter((element)=>element.status === toggle);
  console.log(filterData);

  return (
    <div>
      <Navbar></Navbar>

      <CountBox data={data}></CountBox>

      <Toggles_Btns toggle={toggle} setToggle={setToggle}></Toggles_Btns>

      <Container>
        {filterData.length === 0 ? <h2 className="font-bold text-2xl text-center mb-5 text-purple-500 bg-purple-100 p-3">No Data ❌</h2> : <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 mb-10 mx-5">
        {filterData.map((issu, ind) => {
        
        return <Card key={ind} issu={issu} data={data} setData={setData}></Card>

      })}
      </div>}
      </Container>

      <Footer></Footer>
    </div>
  );
};

export default App;
