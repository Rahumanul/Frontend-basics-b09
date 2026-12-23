import Image from "next/image"
export default function TodList (){
    return (

    
        <>
    <h1 className="text-[22px]  font-bold mb-3.5">Hedy Lamarr'&apos ;Todos</h1>
<Image
  src="https://react.dev/images/docs/scientists/yXOvdOSs.jpg"
  alt="Hedy Lamarr"
  width={100}
  height={100}
  
  
  className="photo h-22.5"

  
/>
<ul className="ps-1.25">
    <li>Invent new traffic lights</li>
    <li>Rehearse a movie scene</li>
    <li>Improve the spectrum technology</li>
    
</ul>
</>
    );
}

