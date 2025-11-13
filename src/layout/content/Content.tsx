import React, { useEffect, useState } from 'react';
import ContentDialog from '../../components/ContentDialog';
import { DatabassService } from '../../../utils/Databass';
import type { ProjectType } from '../../../types/contentType'




const Content = () => {

    const [projects , setProjects]=useState<ProjectType[]>([])


    useEffect(()=>{
        setProjects(DatabassService())
    },[])

    return (
      <div className='flex flex-col items-end w-full text-right gap-y-3 mt-5 rounded-full'>

            <div className='flex flex-col items-end w-full bg-white dark:bg-gray-500 dark:text-white p-3 rounded-xl'>
                <h2 className='font-dana-medium text-2xl'> درباره من</h2>
                <p  className="font-dana " dir="rtl">
                    <p>من محمد محمدی هستم، برنامه‌نویس Frontend و علاقه‌مند به ساخت رابط‌های کاربری زیبا و کاربردی با React و Tailwind CSS.</p>
                    <p>تجربه کار با TypeScript و Next.js را دارم و همیشه دنبال یادگیری تکنولوژی‌های جدید هستم.</p>
                    <p>هدفم توسعه پروژه‌های حرفه‌ای و بهبود مهارت‌های برنامه‌نویسی خودم است.</p>            
             </p>
            </div>

            <div className='flex flex-col items-end  w-full bg-white dark:bg-gray-500 dark:text-white p-3 rounded-xl'>
                <h2 className='font-dana-medium text-2xl '> مهارتها</h2>
                <div className='flex items-center gap-x-3 mt-1.5 pb-2 pr-2'>
                        <img className='size-15' src="/public/images/tailwindcss-mark.d52e9897.svg" alt="" />
                        <img className='size-11' src="/public/images/Next.webp" alt="" />
                        <img className='size-11' src="/public/images/4f1d949d-b2e7-47c6-ab2c-f96bacedf253.png" alt="" />
                        <img className='size-15' src="/public/images/06932238-8406-4c9d-a8a0-ae55a0ea9ddf.png" alt="" />
                        <img className='size-11' src="/public/images/javascript.png" alt="" />
                </div>

            </div>

          
            

            <div className='flex flex-col items-end w-full bg-white dark:bg-gray-500 p-3  rounded-xl'>
                <h2 className='font-dana-medium text-2xl dark:text-white'> پروژه ها</h2>
                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 2xl:grid-cols-5 justify-items-center w-full gap-2'>
                    

                     {
                        projects.map(p=>(
                            <ContentDialog       
                            img={p.img}
                             title={p.title}
                             description={p.description}
                             addtrsGit={p.addtrsGit}
                             icon={p.icon}>

                             <div className='w-55 sm:w-65 md:w-45 lg:w-50 xl:w-55 2xl:w-60 h-70 bg-gray-100 dark:bg-gray-400 mt-2 rounded-sm'>
                                <div className='flex flex-col items-end w-full h-full p-3  dark:text-white'>
                                <div className='w-full flex items-center justify-center h-70'>
                                    <img className='w-full h-33 rounded-xl' src={p.img} alt="" />
                                </div>
                                <div className='flex flex-col justify-end w-full h-full pb-2'>
                                    <h3 className='text-lg font-dana-demibold'>{p.title}</h3>
                                    <p className='line-clamp-2 font-dana'>{p.description}</p>
                                    <div className='flex items-center justify-end'>
                                        <a className='line-clamp-1' href={p.addtrsGit}
                                        >{p.addtrsGit}</a>
                                        <img className='size-6' src={p.icon} alt="" />
                                    
                                    </div>
                                </div>
                            </div>
                          </div>
                            </ContentDialog>

                        ))
                    }

                </div>
            </div>
           
      </div>
      
    );
}

export default Content;
