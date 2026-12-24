import { ServiceCard } from "./ServiceCard";
import car from "../assets/car.png"
import storefront from "../assets/storefront.png"
import phone from "../assets/phone.png"


export const Body1 = () => {
    return (
        <div className="body-one">
            <ServiceCard
                img={car}
                header="Become a Delivery Driver"
                description="You can deliver food on your own time. Signing up only takes a few minutes and a few clicks"
                button="Start Today"
            />
            <ServiceCard
                img={storefront}
                header="Include Yours"
                description="You can add your store or resturant apart of the app and attract some new customers all with the ease of our app."
                button="Sign up"
            />
            <ServiceCard
                img={phone}
                header="Ditch the Web"
                description="Try downloading our app from the appstore for the absolute best possible expirence you can get!"
                button="Download Now"
            />
        </div>
    )
}