import styles from "./styles.module.css";

interface Props {
    placeholder: string
    inputText: string
    required: boolean
    onChange?: React.ChangeEventHandler<HTMLInputElement>;
    maxLength?: number;
    type?: string;
    name: string;
    value?:string;
}

export default function Input({placeholder="", inputText="", required=false, onChange, maxLength = 100, type, name, value}: Props) {
    return (
        <>
            <div className={styles.entryarea}>
                <input value={value} name={name} type={type} maxLength={maxLength} required={required} className={styles.input} onChange={onChange}></input>
                <div className={styles.labelline}>{inputText}</div>
            </div>
        
        </>
    )
}