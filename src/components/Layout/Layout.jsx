import PremiumNavigation from "../Navbar/Navbar";
import PremiumFooter from "../Footer/Footer";
import { COLORS } from "../../utils/colors";

export default function Layout({ children, currentPageName }) {
    return (
        <div className="min-h-screen bg-[#F9FAFB]">
            <style>{`
                :root {
                    --primary: ${COLORS.primary};
                    --secondary: ${COLORS.secondary};
                    --cream: #F9FAFB;
                }
                
                * {
                    scroll-behavior: smooth;
                }
                
                .gradient-text {
                    color: ${COLORS.primary};
                }
                
                .gradient-bg {
                    background: ${COLORS.primary};
                }
            `}</style>

            {/* Navigation Component */}
            <PremiumNavigation />

            {/* Main Content */}
            <main className="pt-24">{children}</main>

            {/* Footer Component */}
            <PremiumFooter />
        </div>
    );
}