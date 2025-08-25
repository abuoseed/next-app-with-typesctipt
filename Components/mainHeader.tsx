'use client'
import React from 'react'
import { Button } from './ui/button'

const MainHeader = () => {
    
  return (
    <div className='mainheader text-white bg-[url(../public/image/imagehome/mainheader.jpg)] bg-cover w-full h-[28rem]'>
    <div className='bg-black/30 py-20 h-full '>
      <div className='w-[50%] mx-auto'>
        <h1 className='text-[30px] text-center'>واقعك لتصميم و برمجة المواقع والتطبيقات</h1>
        <p className='text-[17px] text-center'>نحن مؤسسة تصميم وبرمجة مواقع وتطبيقات رقميه قائمة علي نجاح تجربة المستخدم, نعمل علي خلق حلول تصميمية وبرمجيه مبتكرة</p>
      </div>
      <div className='justify-center flex my-4'>
        <Button>اتصل الان</Button>      
      </div>
    </div>
    </div>
  )
}

export default MainHeader
