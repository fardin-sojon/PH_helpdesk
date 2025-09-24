
import { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Container from './components/Container';
import Toggles_Btns from './components/Toggles_Btns';



const App = () => {

  const [toggle, setToggle] = useState("All")
  console.log(toggle);

  return (
    <div>
      <Navbar></Navbar>

    {/* Box */}
      <Container>
        <div className='grid grid-cols-3 gap-5 my-12'>

        <div className='rounded-md p-7 text-white h-[250px] bg-blue-500 flex flex-col justify-center items-center'>
          <h2 className='text-4xl font-bold'>Pending</h2>
          <span className='font-bold text-2xl mt-2'>0</span>
        </div>

        <div className='rounded-md p-7 text-white h-[250px] bg-purple-500 flex flex-col justify-center items-center'>
          <h2 className='text-4xl font-bold'>Submitted</h2>
          <span className='font-bold text-2xl mt-2'>0</span>
        </div>

        <div className='rounded-md p-7 text-white h-[250px] bg-green-500 flex flex-col justify-center items-center'>
          <h2 className='text-4xl font-bold'>Reviewed</h2>
          <span className='font-bold text-2xl mt-2'>0</span>
        </div>

      </div>
      </Container>

      {/* Toggle Button */}

        <Toggles_Btns toggle={toggle} setToggle={setToggle}></Toggles_Btns>



      <Footer></Footer>
    </div>
  );
};

export default App;