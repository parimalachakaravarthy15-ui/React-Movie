import react, { useEffect, useState } from "react"
import img1 from "../assets/image/movie1.jpg"
import img2 from "../assets/image/movie2.jpg"
import img3 from "../assets/image/movie3.jpg"
import img4 from "../assets/image/movie4.jpg"
import "./slider.css"
export default function Slider() {
    const image = [img1, img2, img3, img4]
    const name = ["m1", "m2", "m3", "m4"]

    const [index, setindex] = useState(0)

    useEffect(() => {
         let time = setInterval(() => {
            setindex(prev => (prev + 1) % image.length)
        }, 2000)

        return () => clearInterval(time)
    }, [image.length])

    return (
        <>
            <h2 className="container">To Display Slidshow Movies</h2>
            <div className="container">

                <img src={image[index]} alt={name[index]} />


            </div>
        </>
    )
}