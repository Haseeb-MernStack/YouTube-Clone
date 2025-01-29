import { useState } from 'react';

function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    // Toggle the menu visibility
    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <>

            <nav className="bg-[#0f0f0f] w-full h-16 overflow-hidden p-4 flex items-center text-white">
                <div className="flex items-center">
                    <div className="relative">
                        {/* Menu Button */}
                        <i
                            className="ri-menu-line text-xl ml-[15px] cursor-pointer hover:bg-[#222222] hover:rounded-md px-2 py-2"
                            onClick={toggleMenu}
                        ></i>

                        {/* Left-Side Menu Popup */}
                        {isMenuOpen && (
                            <div className="fixed left-0 top-0 h-[540px] w-[250px] bg-[#0f0f0f] p-4 overflow-y-auto shadow-lg z-50 transition duration-200">
                                <div className='flex items-center justify-center'>

                                    {/* Close Button */}
                                    <button
                                        onClick={toggleMenu}
                                        className="text-white text-4xl absolute top-4 left-[40px]"
                                    >
                                        &times;
                                    </button>
                                    <i className="ri-youtube-line text-2xl text-[#ff0033] ml-[20px] mt-[7px]"></i>
                                    <h1 className="text-xl font-semibold mt-[7px]">YouTube</h1>
                                </div>

                                {/* Menu Content */}
                                <div className="text-white mt-8">
                                    <div className="flex ml-6 items-center cursor-pointer hover:bg-[#222222] hover:rounded-md">
                                        <i className="ri-home-4-line text-xl"></i>
                                        <span className="ml-[15px] text-[18px]">Home</span>
                                    </div>
                                    <div className="flex ml-6 mt-2 items-center cursor-pointer hover:bg-[#222222] hover:rounded-md">
                                        <i className="ri-video-chat-line text-xl"></i>
                                        <span className="ml-[15px] text-[18px]">Shorts</span>
                                    </div>
                                    <div className="flex ml-6 mt-2 items-center cursor-pointer hover:bg-[#060303] hover:rounded-md">
                                        <i className="ri-video-chat-line text-xl"></i>
                                        <span className="ml-[15px] text-[18px]">Subscriptions</span>
                                    </div>
                                    <hr className='w-48 mt-2 h-[1px] bg-gray-700 ' />
                                    {/* Add more menu items as needed */}
                                    <div className="flex ml-6 mt-2 items-center cursor-pointer hover:bg-[#222222] hover:rounded-md">
                                        <i className="ri-account-circle-line text-xl"></i>
                                        <span className="ml-[15px] text-[18px]">You</span>
                                    </div>
                                    <div className="flex ml-6 mt-2 items-center cursor-pointer hover:bg-[#060303] hover:rounded-md">
                                        <i className="ri-history-line text-xl"></i>
                                        <span className="ml-[15px] text-[18px]">History</span>
                                    </div>
                                    <hr className='w-48 mt-2 h-[1px] bg-gray-700 ' />
                                    {/* Add more menu items as needed */}
                                    <div className='flex flex-col mt-4'>
                                        <p>Sign in to like videos, comment, and subscribe.</p>
                                        <div className="flex items-center border-[1px] gap-2 justify-center border-gray-600 py-[2px] rounded-3xl hover:bg-[#222222] hover:rounded-3xl mt-2">
                                            <i className="ri-account-circle-line text-blue-600 text-xl"></i>
                                            <h1 className="text-[14px] text-blue-600 font-semibold">Sign in</h1>
                                        </div>
                                    </div>
                                    <hr className='w-48 mt-6 h-[1px] bg-gray-700 ' />
                                    {/* Add more menu items as needed */}
                                    <div className='flex flex-col mt-5'>
                                        <h1 className='font-semibold ml-7 text-2xl'>Explore</h1>
                                        <div className="flex ml-6 mt-2 items-center cursor-pointer hover:bg-[#060303] hover:rounded-md">
                                            <i className="ri-fire-line text-xl"></i>
                                            <span className="ml-[15px] text-[18px]">Trending</span>
                                        </div>
                                        <div className="flex ml-6 mt-2 items-center cursor-pointer hover:bg-[#060303] hover:rounded-md">
                                            <i className="ri-music-line text-xl"></i>
                                            <span className="ml-[15px] text-[18px]">Music</span>
                                        </div>
                                        <div className="flex ml-6 mt-2 items-center cursor-pointer hover:bg-[#060303] hover:rounded-md">
                                            <i className="ri-gamepad-line text-xl"></i>
                                            <span className="ml-[15px] text-[18px]">Gaming</span>
                                        </div>
                                        <div className="flex ml-6 mt-2 items-center cursor-pointer hover:bg-[#060303] hover:rounded-md">
                                            <i className="ri-news-line text-xl"></i>
                                            <span className="ml-[15px] text-[18px]">News</span>
                                        </div>
                                        <div className="flex ml-6 mt-2 items-center cursor-pointer hover:bg-[#060303] hover:rounded-md">
                                            <i className="ri-basketball-fill text-xl"></i>
                                            <span className="ml-[15px] text-[18px]">Sports</span>
                                        </div>
                                    </div>
                                    <hr className='w-48 mt-6 h-[1px] bg-gray-700 ' />
                                    {/* Add more menu items as needed */}
                                    <div className='flex flex-col mt-5'>
                                        <h1 className='font-semibold ml-4 text-xl'>More From YouTube</h1>
                                        <div className="flex ml-6 mt-2 items-center cursor-pointer hover:bg-[#060303] hover:rounded-md">
                                            <i className="ri-youtube-fill text-[#ff0033] text-xl"></i>
                                            <span className="ml-[15px] text-[16px]">YouTube Premium</span>
                                        </div>
                                        <div className="flex ml-6 mt-2 items-center cursor-pointer hover:bg-[#060303] hover:rounded-md">
                                            <i className="ri-album-line text-[#ff0033] text-xl"></i>
                                            <span className="ml-[15px] text-[16px]">YouTube Music</span>
                                        </div>
                                        <div className="flex ml-6 mt-2 items-center cursor-pointer hover:bg-[#060303] hover:rounded-md">
                                            <i className="ri-group-3-fill text-[#ff0033] text-xl"></i>
                                            <span className="ml-[15px] text-[16px]">YouTube Kids</span>
                                        </div>
                                    </div>
                                    <hr className='w-48 mt-6 h-[1px] bg-gray-700 ' />
                                    {/* Add more menu items as needed */}
                                    <div className='flex flex-col mt-5'>
                                        <div className="flex ml-6 mt-2 items-center cursor-pointer hover:bg-[#060303] hover:rounded-md">
                                            <i className="ri-settings-2-line text-xl"></i>
                                            <span className="ml-[15px] text-[18px]">Settings</span>
                                        </div>
                                        <div className="flex ml-6 mt-2 items-center cursor-pointer hover:bg-[#060303] hover:rounded-md">
                                            <i className="ri-flag-line text-xl"></i>
                                            <span className="ml-[15px] text-[18px]">Report History</span>
                                        </div>
                                        <div className="flex ml-6 mt-2 items-center cursor-pointer hover:bg-[#060303] hover:rounded-md">
                                            <i className="ri-question-line text-xl"></i>
                                            <span className="ml-[15px] text-[18px]">Help</span>
                                        </div>
                                        <div className="flex ml-6 mt-2 items-center cursor-pointer hover:bg-[#060303] hover:rounded-md">
                                            <i className="ri-feedback-line text-xl"></i>
                                            <span className="ml-[15px] text-[18px]">Send Feedback</span>
                                        </div>
                                    </div>
                                    <hr className='w-48 mt-6 h-[1px] bg-gray-700 ' />
                                    {/* Add more menu items as needed */}
                                    <div>
                                        <p className='mt-2 text-sm'>
                                            About Press Copyright
                                            Contact us Creators
                                            Advertise Developers
                                        </p>

                                        <p className='mt-2 text-sm'>
                                            Terms Privacy Policy & Safety
                                            How YouTube works
                                            Test new features
                                        </p>
                                        <span className='mt-4 text-gray-500'>
                                            &copy; 2024 Google LLC
                                        </span>
                                    </div>
                                    {/* Add more menu items as needed */}

                                </div>
                            </div>
                        )}
                    </div>
                    <div className="flex items-center justify-center ml-12 cursor-pointer">
                        <i className="ri-youtube-line text-2xl text-[#ff0033]"></i>
                        <h1 className="text-xl font-semibold mt-[-2px]">YouTube</h1>
                    </div>
                    <div className="ml-32 flex items-center">
                        <input className="rounded-bl-3xl bg-[#121212] rounded-tl-3xl w-[500px] text-white border-[1px] border-gray-500 px-4 py-2 outline-none" type="text" placeholder="Search" name="search" />
                        <div className="rounded-tr-3xl bg-[#222222] rounded-br-3xl border-[1px] border-gray-500 px-6 py-[6px]">
                            <i className="text-xl font-thin ri-search-line cursor-pointer"></i>
                        </div>
                        <div className="ml-8 rounded-full h-12 w-12 flex items-center cursor-pointer justify-center bg-[#222222] hover:bg-[rgba(172,162,162,0.603)] transition duration-200 hover:rounded-full">
                            <i className="ri-mic-fill text-xl"></i>
                        </div>
                    </div>
                    <div className="flex items-center cursor-pointer">
                        <div className="ml-20">
                            <i className="ri-more-2-fill text-2xl hover:bg-[#222222] px-2 py-2 transition duration-200 hover:rounded-full"></i>
                        </div>
                        <div className="flex ml-4 items-center border-[1px] gap-2 justify-center border-gray-500 px-2 py-[4px] rounded-3xl hover:bg-[#222222] hover:rounded-3xl">
                            <i className="ri-account-circle-line text-xl"></i>
                            <h1 className="text-[14px] font-semibold">Sign in</h1>
                        </div>
                    </div>
                </div>
            </nav>
        </>
    )
}

export default Header
