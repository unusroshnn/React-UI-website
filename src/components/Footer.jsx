import React  from "react";
const Footer = () => {
    return (
        <footer className="bg-gray-900 text-white text-center py-6">
            <p>Trends🌍 © 2025
                MyWebsite. All Rights Reserved.</p>
            <div className="flex justify-center space-x-2 mt-4">
                <a
                href="#" className="text-blue-100 hover:text-blue-600"> 🌐 FaceBook</a>
                <a
                href="#" className="text-blue-100 hover:text-blue-600"> 𝕏 Twitter</a>
                <a
                href="#" className="text-blue-100 hover:text-blue-600"> 🅾 Instagram</a>
            </div>
        </footer>
    )
}
export default Footer;