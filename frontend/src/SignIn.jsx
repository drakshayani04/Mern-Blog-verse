const SignIn = () => {
    return (
        <div className="">
            <div className="flex flex-col items-center mt-12">
                <form className="flex flex-col border-1 border-black w-1/4 py-2 pl-3 rounded-2xl mb-5 m-15 items-center  ">
                    <div className="flex items-center flex-col mt-10 gap-5">
                        <h2 className="text-xl text-black font-bold "> Sign In</h2>
                        <p className="text-xl text-center text-gray-600 font-semibold">Access your account</p>
                    </div>
                    <div className="w-[90%] flex flex-col gap-2 mt-6">
                        <p className="text-md text-gray-700 font-semibold" >Email Address</p>
                        <input type="text" Placeholder="sample@gmail.com" className=" border-1 border-black w-full py-4 px-3 rounded-2xl  focus:outline-none " />
                    </div>
                    <div className="w-[90%] flex flex-col gap-2 mt-5">
                        <p className="text-md text-gray-700 font-semibold" >Password</p>
                        <input type="password" Placeholder="sample123" className=" border-1 border-black w-full py-4 px-3 rounded-2xl ju focus:outline-none " />
                    </div>
                    < div className="flex gap-3  w-[90%] mt-6 justify-between rounded-xl px-3 py-4 items-center ">
                        <div className="flex justify-center">
                            <input className="h-5 w-5" type="checkbox" name="" id="" />

                            <p className="relative">Remember me </p>
                        </div>
                        <p className="text-blue-600 text-semibold hover:border-b-2 border-blue-600  ">Forget Password ?</p>

                    </div>
                    <div className="w-[90%] items-center mt-3 pl-8">
                        <button className="font-semibold rounded-xl w-[90%] bg-blue-600 border-1  text-white py-4 px-3 mt-4 ">Sign in</button>
                    </div>
                    <div className="border-[0.5px] w-[90%] mt-3 border-gray-300"></div>
                    <p className="text-gray-600  pl-3 mt-4 mb-3">Don't have an account?<span className="text-blue-600 text-semibold">Create one here</span></p>

                </form>
            </div>
        </div>


    )
}
export default SignIn