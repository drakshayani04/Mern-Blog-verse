const ProductCard = () => {
    return (
        <div className="border-1 border-black w-[300px] flex flex-col justify-center items-center gap-5 pt-3 py rounded-4xl">
            <img src="vite.svg" className="w-[100px] h-[100px] border-2 to-blue-600 rounded-full" />
            <div className="flex flex-col gap-3 items-center">
                <p className="font-bold text-2xl text-black">ProductName:Milkshake</p>
                <p className="text-gray-600 text-center font-bold text-lg">Cost:30/-</p>
            </div>
            <button className="bg-gray-600 text-white w-[80px] h-[50px] text-sm pt-4 cursor-pointer ">ADD TO CART</button>
        </div>
    )
}
export default ProductCard