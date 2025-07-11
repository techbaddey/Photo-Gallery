import PropTypes from 'prop-types';
import { FaSpinner } from 'react-icons/fa';
import './Gallery.css';
import ImageCard from '../ImageCard/ImageCard';

export default function Gallery({ images, isLoading, error }) {
  if (isLoading) {
    return (
      <div className="loading">
        <FaSpinner className="spinner" />
        <p>Loading images...</p>
      </div>
    );
  }

  if (error) {
    return <div className="error">Error: {error}</div>;
  }

  if (images.length === 0) {
    return <div className="empty">No images found. Try another search!</div>;
  }

  return (
    <div className="gallery">
      {images.map((image) => (
        <ImageCard key={image.id} image={image} />
      ))}
    </div>
  );
}

Gallery.propTypes = {
  images: PropTypes.array.isRequired,
  isLoading: PropTypes.bool.isRequired,
  error: PropTypes.string,
};