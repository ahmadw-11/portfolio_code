"use client";
import React,{useTransition, useState, startTransition} from 'react'
import Image from 'next/image'
import TabButton from './TabButton';
const about_data=[
  {
    title:"Skills",
    id:"Skills",
    content:(
      <ul className='list-disc'>
        <li className='pt-3'>C++</li>
        <li>JAVA</li>
        <li>JavaScript</li>
        <li>ReactJS</li>
        <li>NextJS</li>
        <li>MySQL</li>
      </ul>
    ),
  },
  {
    title:"Education",
    id:"Education",
    content:(
      <ul className='list-disc'>
        <li className='pt-3'>Matriculation</li>
        <li className='font-mono'>The Crescent School</li>
        <li className='pt-4'>Pre Engineering</li>
        <li className='font-mono pb-4'>Punjab Group of colleges</li>
        <li>Bachelors in Computer Science</li>
        <li className='font-mono'>Government college university, Lahore</li>
      </ul>
    ),
  },
  {
  title:"Experiene",
    id:"Experience",
    content:(
      <ul className='list-disc'>
        <li className='pt-3'>Web Developer Intern</li>
      </ul>
    ),
  },
  {
  title:"Hobbies",
    id:"Hobbies",
    content:(
      <ul className='list-disc'>
        <li className='pt-3'>Football</li>
        <li>Table tennis</li>
        <li>Running</li>
        <li>Reading</li>

      </ul>
    ),
  },
]
const About = () => {
  const [tab, setTab] = useState("Skills");
  const [isPending, startTransition] =useTransition();
  const handleCHange = (id)=>{
    startTransition(()=>{
      setTab(id);
    });
  }
  return (
    <section className='text-white'>
        <div className='md:grid md:grid-cols-2 gap-8 items-center py-8 px-4 xl-gap-16 sm-py-16 xl:px-16'>
        <Image src="/images/about.jpg" 
        alt ='about image'
        width={500}
        height={500}/> 
        <div className='mt-4 md-mt-0 text-left flex-flex-col h-full'>
            <h2 className='text-3xl font-bold text-amber-100 py-3'> About Me!</h2>
            <p className='font-light md:text-lg'>
                I’m a passionate BSCS graduate and athlete with a strong interest in building apps and playing football.
                 I have a solid foundation in programming and object-oriented concepts, along with hands-on experience in C++, Java, and JavaScript.
                  I enjoy learning new technologies, tackling challenges, and continuously improving my skills to grow as a software developer and as a football player.
            </p>
            <div className='mt-2'>
                <TabButton 
              selectTab={()=>handleCHange("Skills")} 
              active={tab==="Skills"}
              >Skills
                </TabButton>

                <TabButton 
              selectTab={()=>handleCHange("Education")} 
              active={tab==="Education"}
              >Education
                </TabButton>

                <TabButton 
              selectTab={()=>handleCHange("Experience")} 
              active={tab==="Experience"}
              >Experience
                </TabButton>

                <TabButton 
              selectTab={()=>handleCHange("Hobbies")} 
              active={tab==="Hobbies"}
              >Hobbies
                </TabButton>            
            </div>
            <div className='mt-0'>{about_data.find((t) => t.id===tab).content}</div>
         </div>   
        </div>
    </section>
  )
}

export default About