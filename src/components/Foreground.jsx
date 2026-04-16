import { useRef } from "react";
import { Card } from "./Card";

export const Foreground = () => {
  const data = [
    {
      desc: "This will be displayed on the Frontend",
      filesize: "0.9mb",
      close: false,
      tag:{isOpen:true, tagTitle:"Download now", tagColor:"green"}
    },
     {
      desc: "This will be displayed on the Frontend",
      filesize: "0.9mb",
      close: false,
      tag:{isOpen:true, tagTitle:"Download now", tagColor:"green"}
    },
     {
      desc: "This will be displayed on the Frontend",
      filesize: "0.9mb",
      close: false,
      tag:{isOpen:true, tagTitle:"Download now", tagColor:"green"}
    },
  ];


  const ref = useRef(null);

  return (
    <>
      <div ref={ref} className="fixed top-0 left-0 h-screen w-full bg-zinc-800/50 z-3 flex flex-wrap gap-20">
       {
       data.map((item,index)=>(
            <Card data={item} key={index} reference={ref}/>
        ))
       }
      </div>
    </>
  );
};
