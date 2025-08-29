import React from 'react'
import { Button } from '@/Components/ui/button'
import Image from 'next/image';
const About = () => {
  return (
    <>
      <div className='mx-auto w-full'>
        <div dir='rtl' className='mx-auto w-[70%] text-center my-30'>
          <h1 className='text-[35px] font-bold text-blue-950 mb-10'>واقعك The New Code</h1>
          <p className='text-[22px] '>شركة تقنية مبتكرة متخصصة في تطوير الحلول البرمجية وتصميم التجارب الرقمية المتكاملة، تهدف إلى مساعدة الأفراد والمؤسسات على الانتقال بسلاسة إلى عصر الرقمنة. نقدم مجموعة متنوعة من الخدمات تشمل تصميم وتطوير المواقع والتطبيقات، برمجة الأنظمة المخصصة، تطوير المنصات التعليمية، وحلول التجارة الإلكترونية، مع التركيز على الجودة العالية وتجربة المستخدم المميزة.
            نعمل بفلسفة &quot;الكود الجديد&quot; التي تعكس التزامنا بابتكار أساليب برمجية حديثة وذكية، تواكب التطورات التقنية وتلبي احتياجات السوق المحلي والعالمي. فريقنا يتكون من مبرمجين ومصممين محترفين يمتلكون خبرة واسعة في UI/UX، والتقنيات الحديثة مثل React، Node.js، وLaravel، إضافة إلى التزامنا بمعايير الأمان والمرونة في جميع المشاريع.<br/>
            رؤيتنا أن نكون شريكك الرقمي الموثوق الذي يحول أفكارك إلى منتجات ناجحة تحقق لك التميز والتأثير في عالم التقنية.</p>
        </div>
        <div dir='rtl' className='mx-auto w-[75%] text-center my-20'>
          <h1 className='text-[35px] text-blue-950'>هل أنت مستعد لأعمال أفضل وأكثر إنتاجية؟</h1>
          <p>توقف عن القلق بشأن مشاكل التكنولوجيا. ركز على عملك. دعونا نقدم الدعم الذي تستحقه</p>
          <Button className='my-10'>اتصل الان</Button>
        </div>
        <div >
          <Image className='w-full h-[30rem] object-cover rounded-t-4xl' src='/image/imageabout/00bd2918836832cef79b9ec3b4df0cd2b80e3033.jpg' alt='back ground' width={200} height={100}/>
        </div>
      </div>
    </>
  )
}

export default About