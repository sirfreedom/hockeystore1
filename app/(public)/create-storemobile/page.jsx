'use client'
import { useRouter } from 'next/navigation';
import { useState } from "react"


const createstoremobile = () => {

const router = useRouter();
const [message] = useState("Por ahora... La REGISTRACION, debe hacerse por una computadora por cuestiones de seguridad y demas datos. el resto podes vender y comprar por el CELULAR")


  const Home = () => {
    router.push('/');
  };


       return (
        <>


        <div className="min-h-[80vh] flex flex-col items-center justify-center">
          <p className="sm:text-2xl lg:text-3xl mx-5 font-semibold text-slate-500 text-center max-w-2xl">{message}</p>
          <button onClick={() => Home()} id="btnVolver" key="btnVolver" className="bg-slate-800 text-white px-12 py-2 rounded mt-10 mb-40 active:scale-95 hover:bg-slate-900 transition ">Volver al inicio</button>
        </div>

        </>
    );
};

export default createstoremobile;