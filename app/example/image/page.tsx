import Image from "next/image";
import myimage from "@/app/assets/images/img2.jpg";

export default function Page() {
    return (
        <div>
            <img src="https://img.magnific.com/free-photo/closeup-shot-beautiful-butterfly-with-interesting-textures-orange-petaled-flower_181624-7640.jpg?semt=ais_hybrid&w=740&q=80"/>

            <Image
                src="https://i0.wp.com/picjumbo.com/wp-content/uploads/detailed-shot-of-ripples-at-sunset-free-image.jpeg?w=600&quality=80"
                height={200}
                width={200}
                alt="image"
            />
            
            <img src="/img1.jpg"/>
            <Image 
                src="/img1.jpg"
                height={200}
                width={200}
                alt="image"
            />
            
            <Image src={myimage} alt="image" 
                height={200} width={200}
            />
        </div>
    );
}
// napage

// Create a page 
// http://localhost:3005/classroom/[num]/load?height=100&width=100
// With Image tag load src 
// num -> params -> if 2 -> show image 2 times
// height and width -> searchParams -> set height and width of image