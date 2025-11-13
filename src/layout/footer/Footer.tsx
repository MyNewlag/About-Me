import React from 'react';

const Footer = () => {
    return (
             <div className='flex flex-col gap-y-1 items-end w-full bg-white my-3 
              p-3 rounded-xl dark:bg-gray-500  dark:text-white'>
                <h2 className='font-dana-medium text-2xl '> راه های ارتباطی</h2>
                <div className='flex gap-1'>
                    <a href="https://github.com/MyNewlag">https://github.com/MyNewlag</a>
                      <img className='size-6' src="/public/images/GitHub-Mark-ea2971cee799.png" alt="" />
                </div>
                <div className='flex gap-1'>
                    <span>https://github.com/MyNewlag</span>
                      <img className='size-6' src="/public/images/linkedin-svgrepo-com.svg" alt="" />
                </div>
                <div className='flex gap-1'>
                    <a href="">mohammad.mohammadi0257@gmail.com</a>
                      <img className='size-6' src="/public/images/gmail-svgrepo-com.svg" alt="" />
                </div>
                <div className='flex gap-1'>
                    <span>09127224059</span>
                      <img className='size-6' src="/public/images/phone-call-svgrepo-com.svg" alt="" />
                </div>
            </div>
    );
}

export default Footer;
