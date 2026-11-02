import styles from "./stats.module.css";


type props = {
    title:string;
    value:number;
    icon:string;
}

function Stat(props: props) {
    return (
        <div className={styles.container}>
            <div>
                <img src={props.icon}></img>
            </div>
            <div>
                <h2>{props.title}</h2>
                <h2>{props.value}</h2>
            </div>
        </div>
    )
}


export default Stat;