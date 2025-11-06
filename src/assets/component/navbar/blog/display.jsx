// import React from 'react';
// import { FaBookmark } from "react-icons/fa";

// const Display = ({ cart }) => {
//     console.log(cart);
//     return (
//         <div >
//             {/* <div className='card'>
//                 <h2>Total: </h2>
//                 <img src={cart.image} alt="" />
//             </div> */}
//             <div className="card bg-base-100 w-96 shadow-sm">
//                 <figure>
//                     <img
//                         src={cart.image}
//                         alt="Shoes" />
//                 </figure>
//                 <div className="card-body">
//                     <h2 className="card-title">{cart.brand}</h2>
//                     <p>{cart.description}</p>
//                     <div className="card-actions justify-end">
//                         <button className="btn btn-primary">Buy Now</button>
//                         <div><FaBookmark /></div>

//                     </div>
//                 </div>

//             </div>
//             <div>

//             </div>
//         </div>
//     );
// };

// export default Display;
import React from 'react';
import { FaBookmark } from "react-icons/fa";

const Display = ({ cart, handleBook }) => {
    // const [bookmarked, setBookmarked] = useState(false);
    return (
        <div className="card bg-base-100 w-96 shadow-md m-4">
            <figure>
                <img src={cart.image} alt=
                {cart.brand} className="w-full h-60 object-cover" />
            </figure>

            <div className="card-body">
                <h2 className="card-title">{cart.brand}</h2>
                <p>{cart.description}</p>

                <div className="card-actions justify-between items-center">
                    <button onClick={() => handleBook(cart.name)} className="btn btn-primary">Buy Now</button>

                    {/* Bookmark Icon */}
                    <div className="cursor-pointer text-xl"><button>
                        <FaBookmark onClick={() => handleBook(cart.name)} /></button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Display;
