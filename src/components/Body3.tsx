import { ShowCardLeft } from "./ShowCardLeft";
import membership from "../assets/membership.png"

export const Body3 = () => {
    return (
        <div>
            <ShowCardLeft
                img={membership}
                header="Express Membership"
                description="With the Express Membership you can get special deals and discounts at all your favorite resturants and stack up points to spend on items you love!"
                button="Free Trail"
            />
        </div>
    )
}