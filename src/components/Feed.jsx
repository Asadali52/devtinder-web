import useFeedHook from '../hooks/useFeedHook';
import UserCard from './UserCard';

const Feed = () => {

  const { loading, feed } = useFeedHook();

  return (
    <div className='px-[5%] py-5'>
      <div className='grid grid-cols-4 max-[1100px]:grid-cols-3 max-[800px]:grid-cols-2 max-[600px]:grid-cols-1 gap-4'>
        {loading ? (
          <p className='text-center col-span-full py-10'>Loading....</p>
        ) : (!feed || feed.length === 0) ? (
          <p className='text-center col-span-full py-10 text-xl text-red-300'>No Feed Found</p>
        ) : (
          feed.map((user) => (
            <UserCard buttons={true} key={user._id} user={user} />
          ))
        )}
      </div>
    </div>
  );
};

export default Feed;