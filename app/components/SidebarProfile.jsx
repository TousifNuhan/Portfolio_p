import { Facebook, Github, Linkedin, ScanFace } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { FaXTwitter } from "react-icons/fa6"

const SidebarProfile = () => {
  return (
    <div className="bg-[#161616] static md:fixed  p-8 rounded-[2rem] border border-gray-700 w-auto
    md:w-[350px] lg:w-[300px]">
      <div className="flex gap-4 mb-3 items-center">
        <ScanFace className="text-white" size={50} />
        <h2 className="text-[#E9E9F1] font-semibold text-[28px] leading-7">
          Gazi Mubtasim <br /> Tousif Nuhan
        </h2>
      </div>
      <div className="hidden lg:block relative w-full lg:h-[250px] ">
        <Image
          alt={`Gazi Mubtasim Tousif Nuhan`}
          fill={true}
          src={'https://i.ibb.co.com/yBRDYpd4/Gemini-Generated-Image-nw3x9gnw3x9gnw3x2.png'}
          className="rounded-3xl"
          priority={true}
          style={{objectFit : 'cover'}}
        />
      </div>
      <div>
      <Image
          alt={`Gazi Mubtasim Tousif Nuhan`}
          width={300}
          height={200}
          src={'https://i.ibb.co.com/yBRDYpd4/Gemini-Generated-Image-nw3x9gnw3x9gnw3x2.png'}
          className="rounded-3xl lg:hidden 2xl:block"
          priority={true}
          // style={{objectFit : 'cover'}}
        />
        <h5 className="text-[#E9E9F1] text-xs mt-3">Specialization: <span className="font-semibold text-base">Frontend Developer</span></h5>
        <h5 className="text-[#E9E9F1] text-xs">Based in: <span className="font-semibold text-base">Dhaka, Bangladesh</span></h5>
      </div>

      <div className="flex justify-between mt-3">
        <div className="p-2 border rounded-xl">
          <Link href={`https://github.com/TousifNuhan`}>
            <Github className="text-[#E9E9F1] cursor-pointer" size={20} />
          </Link>  
        </div>
        <div className="p-2 border rounded-xl">
          <Link href={`https://www.linkedin.com/in/gazi-mubtasim-tousif-nuhan/`}>
          <Linkedin className="text-[#E9E9F1] cursor-pointer" size={20} />
          </Link>
        </div>
        <div className="p-2 border rounded-xl">
          <Link href={'https://www.facebook.com/tousif.nuhan.2024'}>
          <Facebook className="text-[#E9E9F1] cursor-pointer" size={20} />
          </Link>  
        </div>
        <div className="p-2 border rounded-xl flex items-center">
            <Link href={'https://x.com/Tousif_Nuhan'}>
            <FaXTwitter className="text-[#E9E9F1] cursor-pointer"/>
            </Link>
        </div>
      </div>
        <Link href={'#contact'}>
        <button className="w-full mt-3 py-3 font-bold text-black bg-gradient-to-r from-pink-300 via-purple-300 to-blue-300 rounded-full shadow-md hover:scale-[1.03] hover:shadow-lg  transition-transform duration-300 ">
            {/* <span className="hover:animate__animated hover:animate__fadeInUp"></span> */}
            Let&apos;s Work Together!
        </button>
        </Link>
        
     
    </div>
  );
};

export default SidebarProfile;
