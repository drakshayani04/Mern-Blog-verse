const NavBar = () => {
    return (
        <div className=" flex justify-around h-16 items-center border-1 border-black">
            <h1 className="font-bold text-xl">Blogverse</h1>
            <button className="text-black-500 hover: bg-blue-300 px-5 py-2 rounded-lg ">HOME</button>
            <div>
                <button className="font-semibold text-gray-700 px-2  cursor-pointer">Sign In</button>
                <button className="bg-blue-500 text-white px-5 py-2 rounded-xl cursor-pointer hover:to-blue-500">Sign Up</button>
            </div>

        </div>
    )
}
export default NavBar