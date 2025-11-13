

import { 
     Dialog,
     DialogContent,
     DialogDescription, 
     DialogTitle,
     DialogTrigger } from "./ui/dialog";
import { DialogHeader } from "./ui/dialog";
import { useState, type ReactNode } from "react";


const ContentDialog = ({children ,img , title,description,addtrsGit,icon}:{children:ReactNode , 
  img:string,
  title:string,
  description:string,
  addtrsGit:string,
  icon:string
      }) => {

      const [open, setOpen] = useState(false);

    return (
    <Dialog open={open} onOpenChange={(isOpen)=>setOpen(isOpen)}>
   
      <DialogTrigger>{children}</DialogTrigger>
           <DialogContent className="sm:max-w-[1200px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-dana text-right text-2xl">{title}</DialogTitle>
            <img className='w-full h-full rounded-xl' src={img} alt="" />
          
            <DialogDescription className='text-gray-900 text-base font-dana' dir="rtl">{description}
           </DialogDescription>
            <DialogDescription className="flex items-center gap-x-1">
              <img className='size-6' src="/public/images/GitHub-Mark-ea2971cee799.png" alt="" />
              <a className='text-gray-900 text-base font-dana underline' href={addtrsGit}>{addtrsGit}</a>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
  
    </Dialog>
    );
}

export default ContentDialog;

