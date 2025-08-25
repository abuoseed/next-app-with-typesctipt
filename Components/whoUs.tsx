import Image from 'next/image';


const WhoUs = () => {
    return (
        <div className='w-full shadow-2xl bg-gray-200'>
            <div>
                <div className="w-full py-10">
                    <h1 className='font-bold mx-auto border-b-3 border-b-blue-500 w-[130px] text-[30px]'> من <span className='text-blue-500'> نحن؟ </span></h1>
                </div>
                <div className='flex justify-around p-10'>
                    <div className="">
                        <Image src='/image/imagehome/be1e99fe16b43fc98aee9b225c711d154910608f.png' alt='image goul' width={350} height={350} />
                    </div>
                    <div dir='rtl' className="w-[30%] my-auto">
                        <h1 className='font-bold text-[25px] '>خطوتك الاولي <span className='text-blue-500'>نحو القمة </span></h1>
                        <p>كوننا رواد التقنيةو, نعمل لنجعل كل عميل رائدا في مجاله, ونرتقي بمشاريعه نحو افاق النجاح, لنكون خياره الاول في تقنية المعلومات ونحافظ علي رياتنا في عالم البرمجه.</p>
                    </div>
                </div>
                <div className="flex justify-around p-10">
                    <div dir='rtl' className="w-[30%] my-auto">
                        <h1 className='font-bold text-[25px] '>اهدافك <span className='text-blue-500'>هي اهدافنا </span></h1>
                        <p>في واقعك, نجمع نخبة من الخبراء في مجالات متعددة لنحول الافكار الي انجازات ملموسة. نعمل بشغف واتقان لتمكين قدرات عملائنا, ودعم مشاريعهم لتتصدر المنافسة وتصبح معيارا للتميز. رؤيتنا واضحة: نحول احلامك الي واقع يلامس القمة.</p>
                    </div>
                    <div className="">
                        <Image src='/image/imagehome/a3b8183ad82784913e21f0cda4dda0d241829009.png' alt='image goul' width={350} height={350} />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default WhoUs
