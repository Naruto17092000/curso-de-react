import './index.css'
import TodoApp from './components/TodoApp';

// '<h1>${nombre}</h1>'
// <> </> | fragment

//Pasar props
function App() {
    return (
        <section className='containerTodoApp'>
             <TodoApp />             
       </section>
    );
}

export default App;
