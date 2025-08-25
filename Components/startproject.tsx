import Image from "next/image"
import { Button } from "./ui/button"
const Startproject = () => {
  return (
    <div className="bg-blue-900/100 h-[300px] mt-20 py-20 flex relative">
      <div className="text-white text-[30px] text-center m-auto  ">
        <h1>لتبدأ معنا قصة نجاحك</h1>
        <Button>ابدأ مشروعك</Button>
      </div>
      <div className="absolute right-20 bottom-0 w-[30%] h-[400px]">
        <Image className="-rotate-20" src='/image/imagehome/89fc4f38b40bb3fb477ea929f98d78574f26117b.png' alt='image section' width={500} height={800}/>
      </div>

    </div>
  )
}

export default Startproject
