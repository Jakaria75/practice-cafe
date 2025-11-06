import React, { use, useState } from 'react';
import './style.css';
import Display from './display';



const Blog = ({ data }) => {

    const [bookmarked, setBookmarked] = useState([])

    const handleBook = (cart) => {
        const user = [...bookmarked, cart]
        setBookmarked(user);
    }
    console.log(bookmarked);

    const items = use(data);
    // console.log(items);
    return (
        <>
            <div className='total-container'>
                <div className='card-container'>

                    {
                        items.map(cart => <Display key={cart.id} cart={cart} handleBook={handleBook}></Display>)
                    }
                </div >
                <div className='card-container'>
                    <h1>Reading time:</h1>
                    <h1>Boookmarked:{bookmarked.length}</h1>
                    {
                        bookmarked.map((marked) => <p>{marked.name}</p>)
                    }
                </div>

                {/* <div className='card-container'>
                    <h1>Total Items: {items.length} </h1>
                </div> */}
            </div>
        </>

    )
};

export default Blog;
