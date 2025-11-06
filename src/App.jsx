
import './App.css'
import Blog from './assets/component/navbar/blog/Blog'
import Class from './assets/component/navbar/blog/class'
import Navbar from './assets/component/navbar/Navbar'

const data = fetch('place.json')
    .then(res => res.json())
function App() {


    return (
        <>
            <Navbar />

            <div>
                <Blog data={data} />
            </div>
            <div>
                <Class> </Class>
            </div>



        </>
    )
}

export default App
