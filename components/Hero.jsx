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

<div className='flex max-xl:flex-col gap-5 max-w-5xl mx-auto my-7'>

    {HeadSlide?.filter(item => item.orden === 0).map((item, index) => (

        <div key={'div1' + index} className='relative flex-1 flex flex-col bg-green-200 rounded-2xl xl:min-h-72 group'>
            <div key={'div2' + index} className='p-3.5 sm:p-11'>
                <div key={'div3' + index} className='inline-flex items-center gap-2 bg-green-300 text-green-600 pr-3 p-1 rounded-full text-[10px] sm:text-xs'>
                    <span key={'span1' + index} className='bg-green-600 px-2 py-0.5 max-sm:ml-1 rounded-full text-white text-[10px]'>
                        Siempre sumando productos..
                    </span>

                    <ChevronRightIcon className='group-hover:ml-1.5 transition-all' size={12} />
                </div>
                <h2 key={'h2' + index} className='text-xl sm:text-3xl leading-[1.2] my-2 font-medium bg-gradient-to-r from-slate-600 to-[#A0FF74] bg-clip-text text-transparent max-w-xs sm:max-w-xs'>
                    {item.descriptiontext}
                </h2>
            </div>

            <Image
                key={'img1' + index}
                src={item?.imgtext}
                id={item?.id}
                alt={item?.descriptiontext}
                width={1050}
                height={1050}
                className='sm:absolute bottom-14 right-0 md:right-0 w-full sm:max-w-xs'
            />
        </div>

    ))}

    <div key={'div11'} className='flex flex-col md:flex-row xl:flex-col gap-3.5 w-full xl:max-w-xs text-xs text-slate-600'>

        {HeadSlide?.filter(item => item.orden !== 0).map((item, index) => (
            <div key={'div12' + index} className={'flex-1 flex items-center justify-between w-full bg-blue-200 rounded-2xl p-4 px-5 group'}>
                <div>
                    <p href='/shop' key={'p1' + index} className='text-xl font-medium bg-gradient-to-r from-slate-800 to-[#FFAD51] bg-clip-text text-transparent max-w-28'>
                        {item?.descriptiontext}
                    </p>
                    <p href='/shop' key={'p2' + index} className='flex items-center gap-1 mt-3'>
                        <Link href="/shop" className="hover:text-blue-500 whitespace-nowrap">
                            Mira mas...
                            <ArrowRightIcon className='group-hover:ml-1.5 transition-all' size={13} />
                        </Link>
                    </p>
                </div>
                <img key={'img2' + index}
                    id={item.id}
                    className='w-24'
                    src={item?.imgtext}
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
