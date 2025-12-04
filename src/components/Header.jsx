import React from "react";

const Header = () => {
    return (
    <header
        className="h-96 bg-cover bg-center flex items-center justify-center text-white"
        style={{
            backgroundImage: "url(https://static.vecteezy.com/system/resources/thumbnails/049/191/168/small/a-modern-workspace-featuring-advanced-technology-including-a-holographic-calendar-and-illuminated-data-streams-creating-an-innovative-and-dynamic-environment-for-productivity-photo.jpg)",
        }}
    >
        <h1 className="text-4xl font-bold bg-black/50 rounded-lg backdrop-blur-sm p-4">🚀Welcome to MyWebsite</h1>
    </header>
    );
};
export default Header;