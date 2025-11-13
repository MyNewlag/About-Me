
import ToggleBtn from '../../components/ToggleBtn';
import { useAppDispatch, useAppSelector } from '../../redux/reduxHooks';
import { setTheme } from '../../redux/theme/darkModeSlice';

const Navdar = () => {

       const dispatch = useAppDispatch()
         const {theme}=useAppSelector(state=>state.darkMode)



    return (
        <div className='relative flex bg-white w-full h-45 dark:bg-gray-500  dark:text-white
        overflow-hidden p-3 rounded-xl'>
            <img className='absolute inset-0 w-full h-full object-cover' src="/public/images/coding.jpg" alt="" />
            <div className='absolute inset-0 bg-black/40'></div>
            <div className='flex items-center justify-center w-1/3 relative z-10'>
                <img src="/public/images/InkedImage (3)_LI.jpg"
                className='w-20 h-20 rounded-full ' alt="myself" />
            </div>
            <div className='flex flex-col items-start justify-center gap-y-3 w-2/3 p-3 relative '>
                <div className='flex items-center justify-end gap-x-2 w-full'>
                    <span className='text-white'>{theme}</span>
                    <ToggleBtn title={theme} onChange={(e)=>dispatch(setTheme(e.target.checked ? "dark" :"light"))}/>
                </div>
                <div>
                    <h2 className='font-dana-medium text-xl text-white'>محمد محمدی</h2>
                <span className='font-dana-medium text-sm text-white' dir="rtl">
                    من یک frontend Developer هستم</span>
                </div>
            </div>
        </div>
    );
}

export default Navdar;
