import { useState } from "react";
import SearchBar from "./components/SearchBar";
import axios from "axios";
import ImageList from "./ImageList";

function App () {
  const [images, setImages] = useState([]);

  const  handleSearchSubmit =  async (searchTerm) => {
   const res =  await axios.get('https://api.unsplash.com/search/photos', {
      params: {query: searchTerm},
      headers: {
      Authorization: 'Client-ID -dYZ8XT9eX6GcNTTH8Bkif-usv_AgCIub2vdd7wjYwY',
     },
    });
    setImages(res.data.results);
  }

  return (
  <div className="ui container" style={{marginTop: '10px'}}>
    <SearchBar onSubmit={handleSearchSubmit} />
    <ImageList images={images} />
  </div>
  )
}
export default App