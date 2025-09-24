import Container from '../components/Container';

const CountBox = ({data}) => {
  // console.log(data);

  const pendingData = data.filter(element=>element.status === "Pending");
  const submittedData = data.filter(element=>element.status === "Submitted");
  const reviewedData = data.filter(element=>element.status === "Reviewed");

  // console.log({pendingData, submittedData, reviewedData});

    return (
        <div>
            <Container>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 my-12 mx-5'>

        <div className='rounded-md p-7 text-white h-[250px] bg-blue-500 flex flex-col justify-center items-center'>
          <h2 className='text-4xl font-bold'>Pending</h2>
          <span className='font-bold text-2xl mt-2'>{pendingData.length}</span>
        </div>

        <div className='rounded-md p-7 text-white h-[250px] bg-purple-500 flex flex-col justify-center items-center'>
          <h2 className='text-4xl font-bold'>Submitted</h2>
          <span className='font-bold text-2xl mt-2'>{submittedData.length}</span>
        </div>

        <div className='rounded-md p-7 text-white h-[250px] bg-green-500 flex flex-col justify-center items-center'>
          <h2 className='text-4xl font-bold'>Reviewed</h2>
          <span className='font-bold text-2xl mt-2'>{reviewedData.length}</span>
        </div>

      </div>
      </Container>
        </div>
    );
};

export default CountBox;