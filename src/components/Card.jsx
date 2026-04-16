import { FaRegFileAlt } from "react-icons/fa";
import { FaDownload } from "react-icons/fa6";
import { IoMdClose } from "react-icons/io";
import { motion } from "framer-motion";

export const Card = ({ data, reference }) => {
  return (
    <>
      <motion.div
        drag
        dragConstraints={reference} 
        whileDrag={{scale:1.2}}
        className="w-60 h-72 rounded-[20px] bg-zinc-900/90 px-6 py-10 overflow-hidden text-white relative"
      >
        <FaRegFileAlt />
        <p className="text-[14px] my-5">{data.desc}</p>

        <div className="mt-7 w-full h-10 absolute left-0 flex justify-between items-center pl-4 pr-4 text-[14px]">
          <p>{data.filesize}</p>
          {data.close ? <FaDownload /> : <IoMdClose className="text-[16px]" />}
        </div>

        {data.tag.isOpen && (
          <div className="absolute bottom-0 h-12 w-full left-0 bg-green-500 flex justify-center items-center text-[14px]">
            <span>Download Now</span>
          </div>
        )}
      </motion.div>
    </>
  );
};
