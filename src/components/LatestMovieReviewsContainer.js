import React, { Component } from 'react';
import 'isomorphic-fetch';
import MovieReviews from './MovieReviews'

const NYT_API_KEY = 'KFrQaVfa0uamClLAOkWAIdzks9vvrvWA';
const URL = 'https://api.nytimes.com/svc/movies/v2/reviews/all.json?'
            + `api-key=${NYT_API_KEY}`;

// Code LatestMovieReviewsContainer Here
export default class LatestMovieReviewsContainer extends Component {

    constructor(props){
        super(props)


        this.state ={ 
            reviews: []
            
        }
    }

    fetchReviews = () => {
        fetch(URL)
        .then(res => res.json())
        .then(review => this.setState({review: review.results}))
    }

    componentDidMount = () => {
      this.fetchReviews()
    }
    
    render() {
        return (
            <div className="latest-movie-reviews">
            <h1>Latest reviews</h1>
             <MovieReviews reviews={this.state.reviews}/>
            </div>
        )
        
    }
    


}
