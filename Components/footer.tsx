

const Footer = () => {
  return (
    <div className="bg-linear-to-r from-blue-950/100 from-25% via-blue-500/45 to-blue-800/30 text-white bg-blue-950 px-10">
      <div className="grid pt-20  grid-cols-4 ">
        <div className="">
          <dl>
            <dt className="text-[20px] pb-2">مركز المساعده</dt>
            <dd className="text-[15px]">اسئلة شائعه</dd>
            <dd className="text-[15px]"> تواصل معنا</dd>
            <dd className="text-[15px]">الدليل الارشادي</dd>
          </dl>
        </div>
        <div className="">
          <dl>
            <dt className="text-[20px] pb-2">التواصل الاجتماعي</dt>
            <dd className="text-[15px]">واتساب</dd>
            <dd className="text-[15px]">فيسبوك</dd>
            <dd className="text-[15px]">لينكد ان</dd>
            <dd className="text-[15px]">انستغرام</dd>
          </dl>
        </div>
        <div className="">
          <dl>
            <dt className="text-[20px] pb-2">روابط المهمة</dt>
            <dd className="text-[15px]">تدريبات واقعك</dd>
            <dd className="text-[15px]">فريق العمل</dd>
            <dd className="text-[15px]">العملاء</dd>
            <dd className="text-[15px]">المدونات</dd>
          </dl>
        </div>
        <div className=''>
          <p>واكب احدث ابتكاراتنا, وتعرف علي مستجدات خدماتنا, واقرأ مقالات ملهمة تساعدك علي الارتقاء بمشاريعك نحو النجاح</p>
        </div>
      </div>
      <div className="text-center pt-15">
        <hr/>
        <p className="p-5">2025 thenewcode@gmail.com</p>
      </div>
    </div>
  )
}

export default Footer
