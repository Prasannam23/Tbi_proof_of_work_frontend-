import { Input } from '@/components/ui/input';
import { CiSearch } from 'react-icons/ci';
import { Profile } from '../component/userProfile';
import { PopoverDemo } from '@/modals/Notification';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import { LogOut, Menu, X } from 'lucide-react';
import { useRouter } from 'next/navigation';

export const Nav = () => {
    const router = useRouter();
    const dispatch = useDispatch();
    const [greet, setGreet] = useState('Good morning');
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const { data } = useSelector(state => state.getAdminDetails);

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

    const toggleMobileMenu = () => {
        setMobileMenuOpen(!mobileMenuOpen);
        if (!mobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    };

    
    useEffect(() => {
        return () => {
            document.body.style.overflow = '';
        };
    }, []);

    return (
        <div>
            <nav className="flex flex-row justify-between w-full h-full pt-2 mt-0 bg-white border-b border-gray-200 navbar">
                
                <button
                    className="block mt-4 ml-2 bg-red-300 md:hidden"
                    onClick={toggleMobileMenu}
                    aria-label="Toggle menu"
                >
                    <Menu className="w-6 h-6 mt-2 bg-red-400" />
                </button>

                <div className="hidden sm:block ml-[2%] h-[50px] w-[40%] md:w-[17%] pt-[3%] sm:pt-0">
                    <div className="gap-0 overflow-hidden text-lg font-bold text-gray-900 truncate lg:text-2xl">
                        {greet}
                        <div className="ml-[2px] mt-[0px] w-fit gap-0 text-xs text-gray-400 lg:text-lg hidden lg:block">
                            Administrator
                        </div>
                    </div>
                </div>

                {/* search bar - hidden on mobile */}
                <div className="ml-[3%] hidden h-[40px] w-[30%] sm:block lg:w-[40%]">
                    <div className="mt-[1%] flex items-center justify-between rounded-md">
                        <div className="relative w-full rounded-md">
                            <span className="absolute inset-y-0 left-0 flex items-center pl-3 rounded-md">
                                <CiSearch className="w-5 h-5 text-gray-500 bg-white rounded-md" />
                            </span>
                            <Input
                                type="search"
                                placeholder="Search"
                                className="placeholder:text-gray-500 h-[50px] w-full rounded-md border border-gray-200 bg-white pl-10 focus:border-gray-300"
                            />
                        </div>
                    </div>
                </div>

                {/* Right side elements */}
                <div className="flex h-[60px] items-center justify-end gap-2 pr-2 md:pr-[4.4%] md:gap-[4%] md:w-[40%] ml-auto">
                    <div className="flex items-center space-x-1 md:space-x-3">
                        <div className="mt-[0.5%] flex h-[30px] w-[30px] cursor-pointer items-center justify-center rounded-lg bg-gray-100 hover:bg-gray-200 hover:text-gray-900 sm:h-[50px] sm:w-[45px] sm:drop-shadow-md transition">
                            <PopoverDemo />
                        </div>
                        <div
                            onClick={handleLogout}
                            className="group mt-[0.5%] flex h-[30px] w-[30px] cursor-pointer items-center justify-center rounded-lg bg-gray-100 hover:bg-gray-200 sm:h-[50px] sm:w-[45px] sm:drop-shadow-md transition"
                        >
                            <LogOut className="h-[20px] w-[80%] group-hover:text-gray-900 sm:h-[25px]" />
                        </div>
                        {/* profile - always visible */}
                        <Link href="/admin/profile">
                            <div className="mt-[0.5%] flex h-[50px] w-[150px] min-w-fit text-wrap items-center">
                                <Profile
                                    imageurl={data?.avatar || '/photo.svg'}
                                    name={data?.firstName || 'Admin'}
                                />
                            </div>
                        </Link>
                    </div>
                </div>
            </nav>

            
            {mobileMenuOpen && (
                <div className="fixed inset-0 z-50 overflow-y-auto bg-white md:hidden">
                    <div className="flex flex-col h-full">
                        <div className="flex items-center justify-between p-4 border-b">
                            <h2 className="text-lg font-bold">Menu</h2>
                            <button onClick={toggleMobileMenu} aria-label="Close menu">
                                <X className="w-6 h-6" />
                            </button>
                        </div>

                        <div className="p-4">
                            {/* Mobile search */}
                            <div className="mb-6">
                                <div className="relative w-full">
                                    <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                                        <CiSearch className="w-5 h-5 text-gray-500" />
                                    </span>
                                    <Input
                                        type="search"
                                        placeholder="Search"
                                        className="h-[40px] w-full rounded-md border border-gray-200 pl-10"
                                    />
                                </div>
                            </div>

                            {/* Mobile profile */}
                            <div className="flex items-center mb-6">
                                <Link href="/admin/profile" className="flex items-center w-full space-x-2">
                                    <div className="flex-shrink-0">
                                        <img
                                            src={data?.avatar || '/photo.svg'}
                                            alt="Profile"
                                            className="w-10 h-10 rounded-full"
                                        />
                                    </div>
                                    <div className="flex-1">
                                        <p className="font-medium">{data?.firstName || 'Admin'}</p>
                                        <p className="text-sm text-gray-500">Administrator</p>
                                    </div>
                                </Link>
                            </div>

                            {/* Mobile menu items */}
                            <div className="space-y-4">
                                <button
                                    onClick={handleLogout}
                                    className="flex items-center w-full p-2 space-x-2 rounded-md hover:bg-gray-100"
                                >
                                    <LogOut className="w-5 h-5" />
                                    <span>Logout</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};