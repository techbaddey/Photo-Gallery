import { useState, useEffect } from 'react';
import axios from 'axios';
import Header from './components/Header/Header';
import SearchBar from './components/SearchBar/SearchBar';
import Gallery from './components/Gallery/Gallery';
import Pagination from './components/Pagination/Pagination';
import './App.css';

export default function App() {
  const [images, setImages] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('nature');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);

  const apiKey = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;

  useEffect(() => {
    const fetchImages = async () => {
      try {
        setIsLoading(true);
        setError(null);
        
        const response = await axios.get('https://api.unsplash.com/search/photos', {
          params: {
            query: searchTerm,
            page,
            per_page: 12, 
            client_id: apiKey
          }
        });
        
        setImages(response.data.results);
        setTotalPages(response.data.total_pages);
      } catch (err) {
        setError(err.message || 'Failed to fetch images');
      } finally {
        setIsLoading(false);
      }
    };

    fetchImages();
  }, [searchTerm, page, apiKey]);

  const handleSearch = (term) => {
    setSearchTerm(term);
    setPage(1); 
  };

  const handlePageChange = (newPage) => {
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app">
      <Header />
      <SearchBar onSearch={handleSearch} />
      <Gallery images={images} isLoading={isLoading} error={error} />
      <Pagination
        currentPage={page}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
    </div>
  );
}