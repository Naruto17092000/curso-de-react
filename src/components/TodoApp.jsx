import styles from "./todoApp.module.css";
import { useState, useEffectt } from "react";

//useEffect()
function TodoApp() {
    const [notas, setNotas] = useState([]);
    
    return (
        <>
             <h1 className={styles.titulo}>Notas</h1>
             <ul className={styles.noteList}>
                {notas.map((nota) => (
                <li className={styles.noteItem} key={nota.id}>
                    {nota.text}
                    </li>
                ))}
             </ul>
        </>
    );
}

export default TodoApp;

// props propiedades