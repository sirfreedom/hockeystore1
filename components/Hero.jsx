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

<div className='flex max-xl:flex-col gap-4 max-w-6xl mx-auto my-8 items-stretch'>

    {HeadSlide?.filter(item => item.orden === 0).map((item, index) => (

        <div key={'div1' + index} className='relative flex-1 flex flex-col justify-between bg-[#B2F5CA] rounded-[2rem] p-8 sm:p-12 overflow-hidden min-h-[340px] group'>
            
            {/* Contenido Izquierda */}
            <div key={'div2' + index} className='z-10 max-w-lg'>
                <div key={'div3' + index} className='inline-flex items-center gap-2 bg-[#82EFA7] text-[#047835] px-3 py-1 rounded-full text-xs font-medium mb-6'>
                    <span key={'span1' + index} className='bg-[#009E43] px-3 py-1 rounded-full text-white text-xs'>
                        Siempre sumando productos..
                    </span>
                    <ChevronRightIcon className='group-hover:translate-x-1 transition-transform' size={14} />
                </div>

                <h2 key={'h2' + index} className='text-3xl sm:text-4xl lg:text-[40px] leading-[1.15] font-semibold text-[#3D7858] tracking-tight'>
                    {item.descriptiontext}
                </h2>
            </div>

            {/* Imagen Principal alineada abajo/centro */}
            <Image
                key={'img1' + index}
                src={item?.imgtext}
                id={item?.id}
                alt={item?.descriptiontext}
                width={1000}
                height={1000}
                className='absolute bottom-0 right-10 max-w-[320px] lg:max-w-[360px] object-contain pointer-events-none'
            />
        </div>

    ))}

    {/* Tarjetas Derechas */}
    <div key={'div11'} className='flex flex-col gap-4 w-full xl:w-[380px] shrink-0'>

        {HeadSlide?.filter(item => item.orden !== 0).map((item, index) => (
            <div key={'div12' + index} className='flex-1 flex items-center justify-between bg-[#C2DCFF] rounded-[1.75rem] p-6 px-7 relative overflow-hidden group min-h-[160px]'>
                <div className='flex flex-col justify-between h-full z-10'>
                    <p key={'p1' + index} className='text-2xl font-semibold text-[#2D4362] leading-tight max-w-[140px]'>
                        {item?.descriptiontext}
                    </p>

                    <p key={'p2' + index} className='mt-4'>
                        <Link href="/shop" className="text-[#3A5375] hover:text-blue-700 text-sm flex flex-col items-start gap-1 font-normal">
                            <span>Mira mas...</span>
                            <ArrowRightIcon className='group-hover:translate-x-1 transition-transform' size={16} />
                        </Link>
                    </p>
                </div>

                <img key={'img2' + index}
                    id={item.id}
                    className='w-28 sm:w-32 object-contain absolute right-4 bottom-2'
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
