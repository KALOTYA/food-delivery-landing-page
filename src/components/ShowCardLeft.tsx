
type ShowCardLeft = {
    img: string;
    header: string;
    description: string;
    button: string;
}

export const ShowCardLeft = (props: ShowCardLeft) => {
    return (
        <div className="show-card-left">
            <div>
                <h1>{props.header}</h1>
                <p>{props.description}</p>
                <button>{props.button}</button>
            </div>
            <img src={props.img}/>
        </div>
    )
}