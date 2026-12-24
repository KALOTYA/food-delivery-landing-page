import { ShowCardRight } from "./ShowCardRight.tsx" 
import favorites from "../assets/favorites.png"

export const Body2 = () => {
    return (
        <div>
            <ShowCardRight
                img={favorites}
                header="Your Favorites in One Place"
                subheader="Anything you crave"
                description="If you are sick then you can get soup from your favorite place. Watching a movie? Then order some snacks from your local drug store, right to your door before the movie starts!"
                button="Browse Now"
            />
        </div>
    )
}
