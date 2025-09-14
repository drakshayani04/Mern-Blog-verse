const SignUp = () => {
    return (
        <div className="flex items-center flex-col mt-10 gap-5">
            <h1 className="text-2xl text-blue-600 font-bold"> Join Blogverse</h1>
            <p className="text-xl text-center text-gray-600 font-semibold">Create your account and <br></br>start your blogging journey today </p>
            <form className="flex flex-col border-1 border-black w-1/3 py-7 items-center mb-5 rounded-2xl" action="">
                <div className="w-[90%] flex flex-col gap-2">
                    <p className="text-md text-gray-700 font-semibold" >Full Name</p>
                    <input type="text" Placeholder="Enter your Full Name" className=" border-1 border-purple-500 w-full py-4 px-3 rounded-2xl  focus:outline-none " />
                </div>
                <div className="w-[90%] flex flex-col gap-2">
                    <p className="text-md text-gray-700 font-semibold" >Email</p>
                    <input type="text" Placeholder="Enter your Email" className=" border-1 border-purple-500 w-full py-4 px-3 rounded-2xl  focus:outline-none " />
                </div>
                <div className="w-[90%] flex flex-col gap-2">
                    <p className="text-md text-gray-700 font-semibold" >Password</p>
                    <input type="password" Placeholder="Enter your Password" className=" border-1 border-purple-500 w-full py-4 px-3 rounded-2xl  focus:outline-none " />
                </div>
                 <div className="w-[90%] flex flex-col gap-2">
                    <p className="text-md text-gray-700 font-semibold" >Confirm Password</p>
                    <input type="text" Placeholder="Confirm your password" className=" border-1 border-purple-500 w-full py-4 px-3 rounded-2xl  focus:outline-none "/>
                </div>
                < div className="flex gap-3 border-1 border-gray-600 w-[90%] mt-5  rounded-xl px-3 py-4 items-center">
                    <input className="h-5 w-5" type="checkbox" name="" id=""/>
                    <p>I agree to the Terms of Service and Privacy Policy</p>
                </div>
                
                <button className="font-semibold rounded-xl w-[90%] bg-purple-500 border-1 text-white py-4 px-3 mt-4">Create account</button>
            <div className="border-[0.5px] border-gray-400 w-[90%] mt-4 ">
                 <p className="text-gray-600 font-semibold wt-90% mt-4 ">Already have an account?<span className="text-purple-600 ">Sign here</span></p>
            <button className="text-semibold text-gray-700 font-semibold hover:bg-gray-400 w-[90%] cursor-pointer rounded-xl">Back to Home</button>
            </div>

            </form>

        </div>
    )
}
export default SignUp
