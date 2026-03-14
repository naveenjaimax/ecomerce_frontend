export default function MoneyBackBanner() {
    return (
        <div style={{
            position: "relative",
            width: "100%",
            height: "280px",
            borderRadius: "16px",
            overflow: "hidden",
            fontFamily: "sans-serif",
        }}>
            <img
                src="https://i.ytimg.com/vi/2d_2bhFkeC4/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLAfw1lMUaBGCMUqkNbmFRZvaZOc9Q"
                alt="Couple relaxing on sofa"
                style={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "center center",
                }}
            />

            <div style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(to right, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.15) 45%, transparent 70%)",
                zIndex: 1,
            }} />

            <div style={{
                position: "relative",
                zIndex: 2,
                padding: "40px 44px",
                maxWidth: "500px",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
            }}>
                <h2 style={{
                    fontSize: "32px",
                    fontWeight: 800,
                    color: "#ffffff",
                    lineHeight: 1.15,
                    margin: "0 0 10px",
                    letterSpacing: "-0.4px",
                }}>
                    Shop worry-free —<br />we've got your back
                </h2>
                <p style={{
                    fontSize: "14px",
                    color: "rgba(255,255,255,0.9)",
                    margin: "0 0 24px",
                    fontWeight: 400,
                }}>
                    If it's not right, we'll make it right. That's the eBay promise.
                </p>
                <button style={{
                    display: "inline-block",
                    width: "fit-content",
                    padding: "11px 26px",
                    background: "#ffffff",
                    border: "none",
                    borderRadius: "999px",
                    fontSize: "14px",
                    fontWeight: 700,
                    color: "#111111",
                    cursor: "pointer",
                    letterSpacing: "0.1px",
                }}>
                    Learn more
                </button>
            </div>
        </div>
    );
}