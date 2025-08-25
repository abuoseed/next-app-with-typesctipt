import Image from 'next/image';
 
type Imagedata={
    url:string;
    description:string;
    id:number;
}[]
const image:Imagedata=[
    {
    url:'/image/imageservieces/7a347dcec39ef723ef5684be5eb62f2b92caea23.jpg',
    description:'برمجة وتصميم تطبيقات',
    id:0,
},
    {
    url:'/image/imageservieces/c55b309a1526286454906b0deaeccbf6d8b5aed3.jpg',
    description:'تصميم وبرمجة مواقع الالكترونية',
    id:1,
},
    {
    url:'/image/imageservieces/92b5b69745b091fdad32ae9be4f997b326c716ed.jpg',
    description:'UI/UX DESIGN',
    id:2,
},
    {
    url:'/image/imageservieces/0869e7593a91b259a770b5c5e93d68b67534850a.jpg',
    description:'تطوير سستم شركات',
    id:3,
},
    {
    url:'/image/imageservieces/d8665692d5ccdd28b9c50ce82a9e33278e204b21.jpg',
    description:'برمجة الالعاب',
    id:4,
},
    {
    url:'/image/imagehome/mainheader.jpg',
    description:'GRAPHIC DESIGN',
    id:5,
},
]
const Services = () => {
  return (
    <div id='servieces' className="py-10 grid column justify-center">
      <div className="font-bold mb-5 text-[30px] text-center">
        <h1>خدماتنا</h1>
      </div>

      <div className='grid grid-cols-3 gap-2 w-full '>
      {image.map(({url,description,id})=>
        <div dir='rtl' key={id} className="my-5">
            <Image className='rounded w-[350px] h-[250px]' src={url} alt='card image' width={300} height={300}/>
            <p>{description}</p>
        </div>
    )}
    </div>
      <div className=""></div>
      
     </div>
  )
}

export default Services
