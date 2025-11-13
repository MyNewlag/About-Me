import type { ProjectType } from "../types/contentType"



export const DatabassService=()=>{


     const Db: ProjectType[] = [
        {id:1 ,img:"/public/images/admin.png" , title:"پروژه ادمین فروشگاه" , description:` این پروژه روی یک هاست واقعی پیاده سازی شده است.
                این پروژه از React و کتاب خانه هایی مثل react-router ، Sweetalert ، bootstrap , redux , formik و ...  استفاده شده شده است .
              ادمین اصلی بر تمام بخشهای پنل ادمبن دسترسی دارد و ادمینهای زیرشاخه به بخشهای محدودی دسترسی دارند .
               دسترسیهای ادمینای زیر شاخه توسط مدیر اصلی تعیین میشود . در این پنل میتوان تمام ویژگیهای هر محصول در یک سایت فروشگاهی را مدیریت کرد.` ,
                addtrsGit:"https://github.com/MyNewlag/react-admin-project" , icon:"/public/images/GitHub-Mark-ea2971cee799.png"},

        {id:2 ,img:"/public/images/coffee.png" , title:"پروژه فروشگاه قهوه " , description:`این پروژه با Tailwind پیاده سازی شده است . دیتا در این پروژه استاتیک میباشد. در این پروژه سعی شده که دیزاین یک فروشگاه قهوه پیاده سازی شود` ,
                addtrsGit:"https://github.com/MyNewlag/coffee-shop-Tailwindcss" , icon:"/public/images/GitHub-Mark-ea2971cee799.png"},

        {id:3 ,img:"/public/images/register.png" , title:" Register پروژه " , description:`استفاده شده است . این پروژه شامل فرم ثبت نام و فرم ورود میباشدformik در این پروژه از ` ,
                addtrsGit:"https://github.com/MyNewlag/react-formik-register-login-2" , icon:"/public/images/GitHub-Mark-ea2971cee799.png"},
        {id:4 ,img:"/public/images/todoApp.png" , title:"پروژه mini site  " , 
                description:`تاکید شده است typescript پیاده سازی شده است .در این پروژه بر اصول   react , tailwind , json-server   میباشد که با todo app  این یک پروژه ` ,
                addtrsGit:"https://github.com/MyNewlag/react-admin-project" , icon:"/public/images/GitHub-Mark-ea2971cee799.png"},
        {id:5 ,img:"/public/images/register.png" , title:"پروژه About Me" , description:`این یک مینی پروژه برای معرفی خودم و پروژه هایم میباشد .
                پیاده سازی شده است shadcn  این پروژه با تلویند و تایپ اسکریپت و با استفاده از کتابخانه` ,
                addtrsGit:"https://github.com/MyNewlag/react-admin-project" , icon:"/public/images/GitHub-Mark-ea2971cee799.png"}
    ]

    return Db
}
