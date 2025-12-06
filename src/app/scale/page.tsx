import Hero from "@/components/hero";
import scaleImg from "public/scale.jpg";

export default function ScalePage() {
    return (
        <Hero imgData={scaleImg} imgAlt="Scale" title="Scale Your Applications Faster With Our Service" />
    );
}