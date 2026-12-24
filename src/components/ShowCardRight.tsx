
type ShowCardRight = {
    img: string;
    header: string;
    subheader: string;
    description: string;
    button: string;
}

export const ShowCardRight = (props: ShowCardRight) => {
    return (
        <div className="show-card-right">
            <div>
                <h1>{props.header}</h1>
                <h3>{props.subheader}</h3>
                <p>{props.description}</p>
                <button>{props.button}</button>
            </div>
            <img src={props.img}/>
        </div>
    )
}