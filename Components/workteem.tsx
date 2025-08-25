import Image from 'next/image';

type CardData = {
    id: number,
    url: string,
    name: string,
    jobTitle: string,
    description: string,
}[]

const card: CardData = [
    {
        id: 0,
        url: '/image/imagehome/b3e988ee2b9f2730a40d657318fbfc409f956736.jpg',
        name: 'عمر عادل',
        jobTitle: 'Front-End',
        description: 'متميز، متخصص في بناء واجهات مستخدم تفاعلية وسلسة باستخدام أحدث التقنيات، ملتزم بتقديم تجربة مستخدم مميزة وتصاميم متجاوبة تلبي تطلعات العملاء.',
    },
    {
        id: 1,
        url: '/image/imagehome/b3e988ee2b9f2730a40d657318fbfc409f956736.jpg',
        name: 'عبدالله',
        jobTitle: 'Mobile App',
        description: 'شغوف بابتكار حلول برمجية فعّالة وذات جودة عالية، يسعى دائمًا لتطوير تجارب المستخدم وتحويل الأفكار إلى تطبيقات عملية تلبي احتياجات العملاء.',
    },
    {
        id: 2,
        url: '/image/imagehome/b3e988ee2b9f2730a40d657318fbfc409f956736.jpg',
        name: 'الاء النتشه',
        jobTitle: 'Design UX-UI',
        description: 'مبدعة تركز على خلق تجارب مستخدم سلسة وجذابة. تجمع بين الفن والتقنية لتحويل الأفكار إلى تصاميم واقعية تلبي احتياجات المستخدم وتعزز من تفاعلهم مع المنتجات الرقمية.',
    },
    {
        id: 3,
        url: '/image/imagehome/b3e988ee2b9f2730a40d657318fbfc409f956736.jpg',
        name: 'عمر عادل',
        jobTitle: 'Front-End',
        description: 'متميز، متخصص في بناء واجهات مستخدم تفاعلية وسلسة باستخدام أحدث التقنيات، ملتزم بتقديم تجربة مستخدم مميزة وتصاميم متجاوبة تلبي تطلعات العملاء.',
    },
    {
        id: 4,
        url: '/image/imagehome/b3e988ee2b9f2730a40d657318fbfc409f956736.jpg',
        name: 'عبدالله',
        jobTitle: 'Mobile App',
        description: 'شغوف بابتكار حلول برمجية فعّالة وذات جودة عالية، يسعى دائمًا لتطوير تجارب المستخدم وتحويل الأفكار إلى تطبيقات عملية تلبي احتياجات العملاء.',
    },
    {
        id: 5,
        url: '/image/imagehome/b3e988ee2b9f2730a40d657318fbfc409f956736.jpg',
        name: 'الاء النتشه',
        jobTitle: 'Design UX-UI',
        description: 'مبدعة تركز على خلق تجارب مستخدم سلسة وجذابة. تجمع بين الفن والتقنية لتحويل الأفكار إلى تصاميم واقعية تلبي احتياجات المستخدم وتعزز من تفاعلهم مع المنتجات الرقمية.',
    },
]
const Workteem = () => {
    return (
        <div className="py-10 grid column justify-center">
            <div className="font-bold mb-15 text-[30px] text-center">
                <h1>فريق العمل</h1>
            </div>
            <div className='grid grid-cols-3 gap-5 w-[80%] mx-auto '>
                {card.reverse().map(({ url, description, name, jobTitle, id }) =>
                    <div key={id} className="text-white relative text-center rounded-3xl bg-blue-950 my-2 px-3 py-10">
                        <Image className='rounded-full absolute left-[40%] top-[-20px] w-[50px] object-cover h-[50px]' src={url} width={50} height={50} alt='personal image' />
                        <h1>{name}</h1>
                        <h2 className='text-cyan-400'>{jobTitle}</h2>
                        <p>{description}</p>
                    </div>
                )}

            </div>
        </div>
    )
}

export default Workteem
