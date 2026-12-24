

type ServiceCard = {
    img: string;
    header: string;
    description: string;
    button: string;
}

export const ServiceCard = (props: ServiceCard) => {
    return (
        <div className="service-card-container">
            <img src={props.img} />
            <h2>{props.header}</h2>
            <p>{props.description}</p>
            <button>{props.button}</button>
        </div>
    )
}