import React, { Component } from 'react';
import 'isomorphic-fetch';
import MovieReviews from './MovieReviews'

const NYT_API_KEY = 'KFrQaVfa0uamClLAOkWAIdzks9vvrvWA';
const URL = 'https://api.nytimes.com/svc/movies/v2/reviews/search.json?'
            + `api-key=${NYT_API_KEY}`;



// Code SearchableMovieReviewsContainer Here
export default class SearchableMovieReviewsContainer extends Component {

    constructor(props){
        super(props)


        this.state ={ 
            reviews: [],
            searchTerm: ""
            
        }
    }

    renderReviews = () => {
        if (this.state.reviews.length > 0) {
          return <MovieReviews reviews={this.state.reviews}/>
        }
      }
     
    fetchResults= () => {
        fetch(URL)
            .then(res => res.json())
            .then(data => this.setState({data: data.results}))
      
    }

    // componentDidMount(){
    //     this.fetchResults()
       
    // }

     submitForm= (e) => {
        // e.prevent.Default()
    //  this.setState={
    //      searchTerm: ""
    //     }
        this.fetchResults()
      

     }

    updatedReview = (e) => {
      console.log(e.target.value)
      this.setState({
          searchTerm: e.target.value
      })
    }


    render() {
        return (
            <div className="searchable-movie-reviews">
                <form onSubmit={this.submitForm}>
                    <label>Search:</label>
                     
                    <input type="text" value={this.state.searchTerm} onChange={this.updatedReview}/>
                    <input type="submit" value="Submit" />
                </form>
           
                {this.renderReviews()}
    
            </div>

                

           
        )
        
    }


}