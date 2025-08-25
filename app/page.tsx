import WhoUs from '@/Components/whoUs';
import MainHeader from '@/Components/mainHeader';
import Services from '@/Components/services';
import Workteem from '@/Components/workteem';
import Startproject from '@/Components/startproject';
import Comment from '@/Components/comment';

export default function Home() {
  return (
    <div className="">
      <MainHeader/>
      <WhoUs/>
      <Services/>
      <Workteem/>
      <Startproject/>
      <Comment/>
   </div>
  );
}
