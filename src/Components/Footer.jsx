import { FaFacebook, FaGithub, FaTwitter } from "react-icons/fa6";

const Footer = () => {
    return (
        <footer className="footer footer-horizontal footer-center bg-base-200 text-base-content rounded p-10">
            <nav>
                <div className="grid grid-flow-col gap-4">
                    <a href="https://x.com/ayaaz___" target="_blank" rel="noopener noreferrer">
                        <FaTwitter size={30} />
                    </a>
                    <a href="https://github.com/arifurrrahman" target="_blank" rel="noopener noreferrer">
                        <FaGithub size={30} />
                    </a>
                    <a href="https://www.facebook.com/rahman.arifur.002" target="_blank" rel="noopener noreferrer">
                        <FaFacebook size={30} />
                    </a>
                </div>
            </nav>
            <aside>
                <p>Copyright © {new Date().getFullYear()} - All right reserved by CouponNest</p>
            </aside>
        </footer>
    );
};

export default Footer;
