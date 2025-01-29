
const Left = () => {
    return (
        <>
            <div className="flex">
                <section className="h-[540px] w-24 bg-[#0f0f0f] text-white gap-6 flex flex-col p-2">
                    <div className="flex flex-col items-center cursor-pointer hover:bg-[#222222] hover:rounded-md">
                        <i className="ri-home-4-line text-xl"></i>
                        <span className="mt-[-4px] text-[14px]">Home</span>
                    </div>
                    <div className="flex flex-col items-center cursor-pointer hover:bg-[#222222] hover:rounded-md">
                        <i className="ri-video-chat-line text-xl"></i>
                        <span className="mt-[-4px] text-[14px]">Shorts</span>
                    </div>
                    <div className="flex flex-col items-center cursor-pointer hover:bg-[#222222] hover:rounded-md">
                        <i className="ri-video-chat-line text-xl"></i>
                        <span className="mt-[-4px] text-[14px]">Subscriptions</span>
                    </div>
                    <div className="flex flex-col items-center cursor-pointer hover:bg-[#222222] hover:rounded-md">
                        <i className="ri-account-circle-line text-xl"></i>
                        <span className="mt-[-4px] text-[14px]">You</span>
                    </div>
                    <div className="flex flex-col items-center cursor-pointer hover:bg-[#222222] hover:rounded-md">
                        <i className="ri-history-line text-xl"></i>
                        <span className="mt-[-4px] text-[14px]">History</span>
                    </div>
                </section>

                <section className="h-24 w-[500px] ml-72 mt-[5px] bg-[#222222] border-[1px] border-gray-600 rounded-xl flex flex-col text-white justify-center p-4">
                    <h1 className="text-center font-semibold text-2xl">Try searching to get started</h1>
                    <p className="mt-4">Start watching videos to help us build a feed of videos {"you'll"} love.</p>
                </section>
            </div>


        </>
    )
}

export default Left
