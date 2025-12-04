import React from "react";

const Hero = () => {
    return (
        <section className="bg-gray-100 text-center py-16">
            <img className="mx-auto rounded-lg w-40 shadow-lg"src="https://codeop.tech/wp-content/uploads/2025/02/What-is-Coding.jpg" alt=""/>
            <h2 className="mt-4 text-3xl font-bold">🎨 Build Amazing UIs with React & vite</h2>
            <p className="text-gray-600 mt-2">Fast, ligthweight, and modern frontend development,</p>
            <button className="bg-blue-400 px-6 py-2 rounded-lg hover:bg-blue-600 transition text-white mt-4"> 🚀 Get Started</button>
        </section>
    );
}

export default Hero;