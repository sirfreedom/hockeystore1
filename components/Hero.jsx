'use client'
import { ArrowRightIcon, ChevronRightIcon } from 'lucide-react'
import Image from 'next/image'
import React from 'react'
import CategoriesMarquee from '@/components/CategoriesMarquee'
import { useState, useEffect } from "react";
import { Find } from '@/Api/HeadSlideHelper';
import Link from "next/link";

const Hero = () => {

    const [HeadSlide, setHeadSlide] = useState([]);

    useEffect(() => {
        Find().then(data => {

            setHeadSlide(data);

        });

    }, []);

    return (
        <>
            <div className='mx-6 hidden sm:block' >

                
<div className='grid grid-cols-1 xl:grid-cols-12 gap-4 max-w-6xl mx-auto my-8 items-stretch'>

    {/* Tarjeta Principal Izquierda (Ocupa 8 columnas) */}
    {HeadSlide?.filter(item => item.orden === 0).map((item, index) => (

        <div key={'div1' + index} className='xl:col-span-8 relative flex flex-col justify-between bg-[#B2F5CA] rounded-[2rem] p-8 sm:p-10 overflow-hidden min-h-[340px] group'>
            
            {/* Contenido Izquierda */}
            <div key={'div2' + index} className='z-10 max-w-[55%] sm:max-w-[60%]'>
                <div key={'div3' + index} className='inline-flex items-center gap-2 bg-[#82EFA7] text-[#047835] pr-3 p-1 rounded-full text-xs font-medium mb-6'>
                    <span key={'span1' + index} className='bg-[#009E43] px-3 py-1 rounded-full text-white text-xs'>
                        Siempre sumando productos ->
                    </span>
                    <ChevronRightIcon className='group-hover:translate-x-1 transition-transform' size={14} />
                </div>

                <h2 key={'h2' + index} className='text-2xl sm:text-3xl lg:text-[36px] leading-[1.18] font-semibold text-[#3D7858] tracking-tight'>
                    {item.descriptiontext}
                </h2>
            </div>

            {/* Imagen Principal (Pegada al borde inferior y centrada hacia la derecha) */}
            <Image
                key={'img1' + index}
                src={item?.imgtext}
                id={item?.id}
                alt={item?.descriptiontext}
                width={1000}
                height={1000}
                className='absolute bottom-0 right-[5%] sm:right-[10%] w-[45%] max-w-[320px] h-auto object-contain pointer-events-none'
            />
        </div>

    ))}

    {/* Columna Derecha (Ocupa 4 columnas) */}
    <div key={'div11'} className='xl:col-span-4 flex flex-col gap-4 h-full'>

        {HeadSlide?.filter(item => item.orden !== 0).map((item, index) => (
            <div key={'div12' + index} className='flex-1 flex items-center justify-between bg-[#C2DCFF] rounded-[1.75rem] p-6 px-7 relative overflow-hidden group min-h-[160px]'>
                
                {/* Texto e Enlace */}
                <div className='flex flex-col justify-between h-full z-10 max-w-[55%]'>
                    <p key={'p1' + index} className='text-xl sm:text-2xl font-semibold text-[#2D4362] leading-tight'>
                        {item?.descriptiontext}
                    </p>

                    <div key={'p2' + index} className='mt-3'>
                        <Link href="/shop" className="text-[#3A5375] hover:text-blue-700 text-xs sm:text-sm flex flex-col items-start gap-1 font-normal">
                            <span>Mira mas...</span>
                            <ArrowRightIcon className='group-hover:translate-x-1 transition-transform' size={15} />
                        </Link>
                    </div>
                </div>

                {/* Imagen Derecha */}
                <img key={'img2' + index}
                    id={item.id}
                    className='w-[38%] max-w-[130px] h-auto object-contain absolute right-4 bottom-3'
                    src={item?.imgtext}
                    alt=""
                />
            </div>
        ))}

    </div>

</div>                

                <CategoriesMarquee key={'cat1'} />

            </div>


        </>
    )
}

export default Hero
