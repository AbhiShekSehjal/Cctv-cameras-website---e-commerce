function Carousel() {
    return (
        <>
            <div
                id="carouselExampleInterval"
                className="carousel slide vh-100 position-relative"
                data-bs-ride="carousel"
                data-bs-interval="3000"
            >
                <div className="carousel-inner h-100">
                    {["mainImg1.jpg", "mainImg2.jpg", "mainImg3.jpg"].map((img, i) => (
                        <div
                            key={i}
                            className={`carousel-item ${i === 0 ? "active" : ""} h-100`}
                        >
                            <div className="position-relative w-100 h-100">
                                <img
                                    src={`/images/${img}`}
                                    className="d-block w-100 h-100 object-fit-cover"
                                    alt={`Slide ${i + 1}`}
                                />
                                <div className="position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-75"></div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* <button
                    className="carousel-control-prev"
                    type="button"
                    data-bs-target="#carouselExampleInterval"
                    data-bs-slide="prev"
                >
                    <span className="carousel-control-prev-icon" aria-hidden="true" />
                    <span className="visually-hidden">Previous</span>
                </button>
                <button
                    className="carousel-control-next"
                    type="button"
                    data-bs-target="#carouselExampleInterval"
                    data-bs-slide="next"
                >
                    <span className="carousel-control-next-icon" aria-hidden="true" />
                    <span className="visually-hidden">Next</span>
                </button> */}
            </div>

            <div className="hero-text-wrapper">
                <p className="firstText">Looking for?</p>
                <h1 className="secondText">We are offering simple <span className="thirdText">&</span> affordable security system</h1>
                <p className="thirdText">
                    We always provide best service to our clients.
                </p>
                <div className="d-flex flex-column flex-sm-row gap-3 mt-3">
                    <button className="button2">Read more</button>
                    <button className="button2">Contact us</button>
                </div>
            </div>
        </>
    );
}

export default Carousel;
