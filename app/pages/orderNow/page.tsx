import { Button } from "@/Components/ui/button"
import Image from "next/image"
import React from 'react'

const OrderNow = () => {
  return (
    <>
      <div className='w-[90%] bg-linear-to-tr from-neutral-500  to-white mx-auto my-10 rounded-4xl p-20'>
        <h1 className='text-[30px] text-center font-bold pb-20'>تواصل معنا</h1>
        <div className="">
          <form dir='rtl' className='w-[100%] grid'>
            <div className=" flex gap-20 justify-between">
              <div className="w-[40%]">
                <label className='w-[100%] p-2' htmlFor="firstname">الاسم الاول </label>
                <input className='bg-white shadow-black/50 shadow-md rounded-sm h-[40px] w-[100%] p-5 mb-15' placeholder='الاسم الاول ' id='firstname' type="text" />
              </div>
              <div className="w-[40%]">
                <label className='w-[100%] p-2' htmlFor="lastname">الاسم الثاني</label>
                <input className='bg-white shadow-black/50 shadow-md rounded-sm h-[40px] w-[100%] p-5 mb-15' placeholder='الاسم الثاني' id='lastname' type="text" />
              </div>
            </div>
            <div className="w-[40%]">
              <label className='w-[100%] p-2' htmlFor="email">البريد الإلكتروني</label>
              <input className='bg-white shadow-black/50 shadow-md rounded-sm h-[40px] w-[100%] p-5 mb-15' placeholder='مثال thenewcode@gmail.com' id='email' type="email" />
            </div>
            <div className="w-[40%]">
              <label className='w-[100%] p-2' htmlFor="phone">رقم الهاتف</label>
              <input className='bg-white shadow-black/50 shadow-md rounded-sm h-[40px] w-[100%] p-5 mb-15' placeholder='مثال 0562313214' id='phone' type="text" />
            </div>
            <div className="w-[90%]">
              <label className='w-[100%] p-2' htmlFor="comment">نص الرسالة</label>
              <input className='bg-white shadow-black/50 shadow-md rounded-sm h-[170px] w-[100%] text-right p-5 mb-15' placeholder='اكتب كافة تفاصيل طلبك' id='comment' type="textarea" />
            </div>
            <Button className="w-[25%] h-[50px] mx-auto">ارسل طلبك</Button>
          </form>
        </div>
      </div>
      <div className="">
        <Image className="w-[90%] h-[40rem] mx-auto m-10 border-4 border-neutral-400" src='/image/imageorder/1f4fbb20448db3b48ffbefb3a77149e60d2b6306.png' alt='map' width={200} height={100}/>
      </div>
    </>
  )
}

export default OrderNow
