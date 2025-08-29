'use client'
import Image from "next/image";
import Link from "next/link";
import { FaFacebookF, FaTwitter, FaInstagram, FaPhone } from "react-icons/fa6";
import { TfiEmail } from "react-icons/tfi";

import { usePathname } from "next/navigation";
const links = [
    { name: "الرئسية", path: "/" },
    { name: "عن الشركه", path: "/pages/about" },
    { name: "الخدمات", path: "/pages/servieces" },
    { name: "اعمالنا", path: "/pages/work" },
    { name: "المدونة", path: "/pages/blog" },
    { name: "اطلب الان", path: "/pages/orderNow" },
    { name: "خدمة العملاء", path: "/pages/customerservice" },
];

const Header = () => {
    const pathname = usePathname()
    return (
        <>
            <div className="topbar flex w-full text-white p-[5px] bg-blue-900">
                <div className=" w-[40%] text-[13px] justify-start items-center flex">
                    <FaTwitter className="mr-1 rounded-full p-[2px] text-neutral-500 bg-white" />
                    <FaFacebookF className="mr-1 rounded-full p-[2px] text-neutral-500 bg-white" />
                    <FaInstagram className="mr-1 rounded-full p-[2px] text-neutral-500 bg-white" />
                    <p dir='rtl' >تابعنا علي هذه الصفحات:</p>
                </div>
                <div className="flex w-[60%] justify-end mr-[40px] ">
                    <div className="text-[13px] mx-3 items-center flex">
                        <FaPhone />
                        <p>12200000000</p>
                    </div>
                    <div className="flex mx-3  text-[13px] items-center">
                        <TfiEmail />
                        <p>thenewcode@gmail.com</p>
                    </div>
                </div>
            </div>
            <div className="navigtionbar px-auto flex justify-center items-center shadow-2xl text-black bg-white rounded-b-4xl">
                <div dir="rtl" className="flex w-[70%] justify-center text-[13px]">
                    {links.map(({ name, path }, index) =>
                        <Link href={path} key={index} className={`${path === pathname && 'text-blue-900 border-b-2 border-b-blue-900'} mr-3 capitalize font-medium hover:text-blue-900 transition-all`}>{name}</Link>
                )}
                </div>
                <div className="h-[100px] flex items-center">
                    <Image src="/logo/logo.png" width={130} height={130} alt="logo" />
                </div>
            </div>
        </>
    )
}

export default Header
