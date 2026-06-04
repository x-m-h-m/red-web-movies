const AnimatedText = () => {
    return (
    <div className="absolute inset-0 flex items-center">
        <p
            className="whitespace-nowrap text-4xl font-bold"
            style={{
                color: "white",
                textShadow: `
      0 0 5px #ff003c,
      0 0 10px #ff003c,
      0 0 20px #ff003c,
      0 0 40px #ff003c
    `,
                animation: "slide-loop 10s linear infinite",
            }}
        >
            Welcome to Red Web Movies
        </p>
    </div>
    );
};
export default AnimatedText
