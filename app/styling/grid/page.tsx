//1.Grid
//2.Grid cols
//3.Gap
//4.Name and colors
//5.Breakpoints and Media quaries
//6.Responsive Desingn
export default function GridPages() {
    return(
     <div className="flex flex-col min-h-screen justify-center items-center p-6 bg-amber-200 gap-6">
        <h1 className="text-3xl font-bold">1. Tailwind Grid Layout</h1>
        <div className=" w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            <div className="h-40 w-full p-6 bg-purple-400 text-center">
                child 01
                
                </div>
            <div className="h-40 w-full p-6 bg-teal-400 text-center">
                     child 02</div>

                     <div className="h-40 w-full p-6 bg-orange-400 text-center">
                     child 03</div>

                     <div className="h-40 w-full p-6 bg-emerald-400 text-center">
                     child 04</div>

                     <div className="h-40 w-full p-6 bg-indigo-400 text-center">
                     child 05</div>

                     <div className="h-40 w-full p-6 bg-lime-400 text-center">
                     child 06</div>

                     <div className="h-40 w-full p-6 bg-red-400 text-center">
                     child 07</div>

                     <div className="h-40 w-full p-6 bg-blue-400 text-center">
                     child 08</div>
            
                  
      </div>
      </div>
    );
}