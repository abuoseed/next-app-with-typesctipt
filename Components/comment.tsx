import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, } from "@/Components/ui/carousel"
import Image from 'next/image';
import { BiSolidQuoteAltRight } from "react-icons/bi";
const comment = [
    {
        id: 2,
        url: '/image/imagehome/9675f7daccfcdefa88d7920ddbda8599137ad77c.jpg',
        name: 'هند ابراهيم',
        description: 'خدمة ممتازة! الفريق كان دقيقًا وملتزمًا بالمواعيد، وأبدع في تنفيذ العمل حتى أصبح كل شيء مثاليًا. أنصح بالتعامل مع واقعك لكل من يبحث عن جودة واحترافية لا تُضاهى.',
        jobTitle: 'UI/UX',
        stars: 5,
    },
    {
        id: 0,
        url: '/image/imagehome/b3e988ee2b9f2730a40d657318fbfc409f956736.jpg',
        name: 'نادي احمد',
        description: 'خدمة ممتازة! الفريق كان دقيقًا وملتزمًا بالمواعيد، وأبدع في تنفيذ العمل حتى أصبح كل شيء مثاليًا. أنصح بالتعامل مع واقعك لكل من يبحث عن جودة واحترافية لا تُضاهى.',
        jobTitle: 'business woman',
        stars: 5,
    },
    {
        id: 1,
        url: '/image/imagehome/9675f7daccfcdefa88d7920ddbda8599137ad77c.jpg',
        name: 'ميار علي',
        description: 'خدمة ممتازة! الفريق كان دقيقًا وملتزمًا بالمواعيد، وأبدع في تنفيذ العمل حتى أصبح كل شيء مثاليًا. أنصح بالتعامل مع واقعك لكل من يبحث عن جودة واحترافية لا تُضاهى. ',
        jobTitle: 'front end',
        stars: 3,
    },
    {
        id: 3,
        url: '/image/imagehome/b3e988ee2b9f2730a40d657318fbfc409f956736.jpg',
        name: ' عبدالله علي',
        description: 'خدمة ممتازة! الفريق كان دقيقًا وملتزمًا بالمواعيد، وأبدع في تنفيذ العمل حتى أصبح كل شيء مثاليًا. أنصح بالتعامل مع واقعك لكل من يبحث عن جودة واحترافية لا تُضاهى.',
        jobTitle: 'project manegar',
        stars: 5,
    },
    {
        id: 4,
        url: '/image/imagehome/b3e988ee2b9f2730a40d657318fbfc409f956736.jpg',
        name: 'احمد شريف',
        description: 'خدمة ممتازة! الفريق كان دقيقًا وملتزمًا بالمواعيد، وأبدع في تنفيذ العمل حتى أصبح كل شيء مثاليًا. أنصح بالتعامل مع واقعك لكل من يبحث عن جودة واحترافية لا تُضاهى. ',
        jobTitle: 'business man',
        stars: 4,
    },
]



const Comment = () => {

    return (
        <div className="h-[25rem] flex justify-around items-center py-10 bg-linear-to-b from-white/100  to-black/20  ">

            <div className="w-[40%] h-[15rem] p-5 bg-linear-to-b from-blue-950/100  to-blue-800/60 relative rounded-2xl">
                <div className="w-full h-full absolute top-2 right-2 bg-white rounded-2xl">
                    <Carousel >
                        <CarouselContent>
                            {comment.map(({ id, url, name, description, jobTitle}) =>
                                <CarouselItem className="flex justify-between items-center" key={id} >
                                    <div className='w-full h-full'>
                                        <Image className="rounded-2xl object-cover w-[120px] h-[170px] m-auto" src={url} alt="photo" width={120} height={170} />
                                    </div>
                                    <div className="w-[65%] p-4 m-auto">
                                        <div className="flex justify-between">
                                            <div className="text-[15px] text-gray-600"><h1>{name}</h1>
                                                <p className="text-[12px] text-gray-500/90">{jobTitle}</p>
                                                <p>⭐⭐⭐⭐⭐</p>
                                            </div>
                                            <div className=""><BiSolidQuoteAltRight className="w-[40px] h-[40px] text-white/80 bg-blue-900" /></div>
                                        </div>
                                        <p className="text-[15px] text-gray-600" dir="rtl">{description}</p>
                                    </div>
                                </CarouselItem>
                            )}
                        </CarouselContent>
                        <CarouselPrevious />
                        <CarouselNext />
                    </Carousel>
                </div>
            </div>
            <div dir="rtl" className="w-[30%]">
                <h1 className="text-[35px] text-blue-950">اراء العملاء عن تجربتهم معنا</h1>
                <p>اطلع علي تجارب عملائنا السعداء, واكتشف كيف ساهمت خدماتنا في تعزيز نجاح مشاريعهم وتحقيق اهدافهم</p>

            </div>

        </div>
    )
}

export default Comment
