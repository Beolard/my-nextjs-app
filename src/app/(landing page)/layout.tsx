
import type { Metadata } from "next";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { CartProvider } from "../../context/CartContext";
export const metadata: Metadata = {
  title:  "Doykay Pharmacy | Trusted Online Pharmacy in Nigeria",
  description:  "Doykay Pharmacy is your trusted destination for quality medications, health supplements, and wellness products. Fast delivery, expert advice, and affordable prices — all in one place.",
}

export default function LandingPageLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div>
      
      <CartProvider>
        
   <Navbar/>
 {children}
   <Footer/>
   </CartProvider>
   
     </div>
  )
}
