import { Input } from '@/components/ui/input';
import { CiSearch } from 'react-icons/ci';
import { Profile } from '../component/userProfile';
import { PopoverDemo } from '@/modals/Notification';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import { LogOut } from 'lucide-react';
import { useRouter } from 'next/navigation';

export const Nav = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const [greet, setGreet] = useState('Good morning');

  const { loading, success, data } = useSelector((state) => state.getAdminDetails);

  useEffect(() => {
    const currentTime = new Date();
    const hours = currentTime.getHours();
    if (hours >= 0 && hours < 12) {
      setGreet('Good Morning !');
    } else if (hours >= 12 && hours < 18) {
      setGreet('Good Afternoon !');
    } else {
      setGreet('Good Evening !');
    }
  }, []);

  async function handleLogout() {
    await localStorage.removeItem('accessTokenAdmin');
    await localStorage.removeItem('refreshTokenAdmin');
    await router.push('/signin');
    setTimeout(() => {
      toast.success('Logout successfully');
    }, 1000);
  }

  return (
    <div className="navbar mt-0 flex w-full flex-row items-center justify-between bg-[#FDFDFD] px-[2%] pt-[10px]">

      {/* LEFT GREETING */}
      <div className="hidden sm:flex h-[50px] w-[20%] flex-col justify-center">
        <div className="text-[#1b1b1b] text-md font-bold lg:text-xl truncate">
          {greet}
        </div>
        <div className="text-sm text-[#A2A1A8] lg:text-lg">Administrator</div>
      </div>

      {/* CENTER SEARCH BAR */}
      <div className=" h-[50px] w-[40%]">
        <div className="relative w-full">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3">
            <CiSearch className="h-5 w-5 text-gray-500" />
          </span>
          <Input
            type="search"
            placeholder="Search"
            className=" w-full h-[50px] rounded-md border border-gray-200 bg-white pl-10 focus:border-gray-300 placeholder:text-[#1b1b1b]"
          />
        </div>
      </div>


      <div className="flex h-[60px] items-center justify-end gap-4 sm:pr-5 w-fit">

        <div className="flex h-[40px] w-[40px] items-center justify-center rounded-lg bg-white hover:bg-[#1E3A8A] hover:text-white sm:h-[50px] sm:w-[45px]">
          <PopoverDemo />
        </div>


        <div
          onClick={handleLogout}
          className="group flex h-[40px] w-[40px] cursor-pointer items-center justify-center rounded-lg bg-white hover:bg-[#1E3A8A] sm:h-[50px] sm:w-[45px]"
        >
          <LogOut className="h-[25px] w-[80%] group-hover:text-white" />
        </div>


        <Link href="/admin/profile" className="flex items-center  rounded-md px-2  w-fit sm:w-[200px]">
          <Profile
            imageurl={data?.avatar || '/photo.svg'}
            name={data?.firstName || 'Admin'}
          />
        </Link>
      </div>
    </div>
  );
};
