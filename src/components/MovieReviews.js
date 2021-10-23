// Code MovieReviews Here
import React, { Component } from 'react';



const MovieReviews = ({ reviews }) => {
   
    
    return (
        <div className="review-list">
            <ul>
            {reviews.map(review => 
                <div className="review">
                    <li>
                    
                    </li>
                </div>
        )
            }
            </ul>
        </div>
    )
}

// MovieReviews.defaultProps = {
//     reviews: []
// }

export default MovieReviews
// KFrQaVfa0uamClLAOkWAIdzks9vvrvWA