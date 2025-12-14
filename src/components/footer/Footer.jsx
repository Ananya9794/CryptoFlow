import './footer.css'
import { SlSocialFacebook } from "react-icons/sl";
import { TfiTwitter } from "react-icons/tfi";
import { CgInstagram } from "react-icons/cg";
import { SlSocialLinkedin } from "react-icons/sl";
import { PiGithubLogoBold } from "react-icons/pi";
const Footer=()=>{
    return(
        <>
        <div className="footer">
            <div className="footerTop">
                <div className="footer-content">
                    <h3>CryptoFlow</h3>
                    <p>The most trusted cryptocurrency platform, empowering traders with innovative tools and unparalleled security.</p>
                    <span><SlSocialFacebook /></span>
                    <span><TfiTwitter /></span>
                    <span><CgInstagram /></span>
                    <span><SlSocialLinkedin /></span>
                    <span><PiGithubLogoBold /></span>
                </div>
                <div className="footer-product">
                    <h4>Products</h4>
                    <p>Exchange</p>
                    <p>Wallet</p>
                    <p>API</p>
                    <p>Institutional</p>
                    <p>Defi Platform</p>
                </div>
                <div className="footer-resource">
                    <h4>Resource</h4>
                    <p>Blog</p>
                    <p>Tutorials</p>
                    <p>Market Data</p>
                    <p>Documentation</p>
                    <p>Help Center</p>
                </div>
                <div className="footer-company">
                    <h4>Company</h4>
                    <p>About</p>
                    <p>Career</p>
                    <p>Press</p>
                    <p>Legal&Privacy</p>
                    <p>Contact Us</p>
                </div>
            </div>
            <div className="footerBottom">
                <div>© 2025 CryptoFlow. All rights reserved. ~ Distributed By ThemeWagon</div>
                <div>
                    <span>Terms of Service</span>
                    <span>Privacy Policy</span>
                    <span>Cookie Policy</span>
                </div>
            </div>

        </div>
        </>
    )
}
export default Footer;