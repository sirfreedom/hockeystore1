import Banner from "@/components/Banner";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GoogleTagManager from '@/components/GoogleTagManager';

export default function PublicLayout({ children }) {
  const layoutStyles = {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
    gap: '20px'
  };

  const mainStyles = {
    flex: 1
  };

  const footerStyles = {
    marginTop: 'auto'
  };

  return (
    <div style={layoutStyles}>
      {/* Sección del encabezado que junta Banner y Navbar */}
      <header>
        <Banner />
        <Navbar />
        <GoogleTagManager />
      </header>

      {/* Sección principal para el contenido variable */}
      <main style={mainStyles}>
        {children}
      </main>

      {/* Sección del pie de página */}
      <footer style={footerStyles}>
        <Footer />
      </footer>
    </div>
  );
}