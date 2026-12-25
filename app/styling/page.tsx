import Image from "next/image";
import Link from "next/link";

//React Functional component
//React server component (RSC)
//Pascal case Naming convention
export default function  StylingwithTailwind () {
console.log("Server component is rendering")

return (
    <div className="relative flex flex-col min-h-screen justify-center items-center gap-6">
        <h1 className="text-sky-500 font-bold text-3xl capitalize ">This my first Heading as h1</h1>
        

        <h2 className="font-bold text-lg text-primary">
            1.Primary Design Token</h2>

        <div className="flex gap-4 text-xs text-center">
            <div className="w-40 h-40 p-4 bg-primary text-white">
                 background primary
                 </div>
             
             <div className="w-40 h-40 p-4 border-primary border">
                border primary
                </div>

                
            <div className="w-40 h-40 p-4 outline-primary outline-4">
            outline primary
              </div>

              <div className=" relative w-40 h-40 p-4 outline-primary border">
                <h2>positions (Relative/Absolute)</h2>
                <div className="w-20 h-20 bg-purple-500 absolute bottom-2 right-3 z-40">
                               
                            
            {/* Image Here*/}
              <Image
               src="/image/sample.jpg"
               alt="Sample image" 
               className="h-full w-full object- contain" 
               width={80}
               height={80}
               /> 
               </div>
               </div> 

                <div className="w-40 h-40 p-4 bg-emerald-500">
            Named Colors
            <br/> (Emerald 500)     
        </div>

        <div className="w-20 h-20 p-4 bg-amber-500 absolute top-2 right-3 z-50">

        </div>




          <div className="w-60 h-40 p-4 bg-indigo-700 text-white text-left">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed eiusmod tempor incidunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquid ex ea commodi consequat. Quis aute iure
            Custom Colors
            <br/> (#6c5ce7)     
        </div>
        
        </div>

        <h2 className="text-emerald-500 font-bold text-lg"> 1. Flex VS Grid
            (Text Emerald 5)
        </h2>

        <ol className="flex flex-col space-y-1">
            <Link href="/styling/grid">
            <li className="w-full text-primary hover:underline">
                 Example 01 : Grid</li>
            </Link>
            <Link href="/styling/flex-box">
            <li className="w-full text-primary hover:underline">
                 Example 02 : Flex box</li>
            </Link>

            
            <Link href="/styling/flex-one">
            <li className="w-full text-primary hover:underline">
                 Example 03 : Flex 1</li>
            </Link>

        </ol>
       {/* <p className="">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed eiusmod tempor incidunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquid ex ea commodi consequat. Quis aute iure reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint obcaecat cupiditat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum </p>*/}
    </div>

);
}