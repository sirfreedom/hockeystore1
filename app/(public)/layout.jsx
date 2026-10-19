'use client'
import Banner from "@/components/Banner";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Script from 'next/script';

export default function PublicLayout({ children }) {

const layoutStyles = {
  display: 'flex',
  flexDirection: 'column',
  minHeight: '100vh', // Hace que el layout ocupe toda la pantalla
  gap: '20px'          // Esto crea una separación automática (margen) entre cada sección
};

const mainStyles = {
  flex: 1 // Hace que el contenido del medio crezca y empuje al footer hacia abajo
};

const footerStyles = {
  marginTop: 'auto' // Asegura que el footer se quede abajo si hay poco contenido
};

    return (
        <>
<div style={layoutStyles}>
      {/* Sección del encabezado que junta Banner y Navbar */}
      <header>

      <head>
        {/* 1. Script principal de GTM en el head */}
        <Script id="google-tag-manager" strategy="beforeInteractive">
          {`
            <script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-W4MDLHR5');</script>
          `}
        </Script>
      </head>


        <Banner />
        <Navbar />
      </header>

    <body>
        {/* 2. Etiqueta noscript requerida por GTM */}
          <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-W4MDLHR5"
          height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
        
        {/* Sección principal para el contenido variable */}
        <main style={mainStyles}>
          {children}
        </main>

        <NextScript />
      </body>

      {/* Sección del pie de página */}
      <footer style={footerStyles}>
        <Footer />
      </footer>
    </div>
        </>
    );
}
