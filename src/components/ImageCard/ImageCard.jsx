import PropTypes from 'prop-types';
import { FaUser, FaHeart } from 'react-icons/fa';
import './ImageCard.css';

export default function ImageCard({ image }) {
  return (
    <div className="image-card">
      <div className="image-container">
        <img
          src={image.urls.regular}
          alt={image.alt_description || 'Unsplash image'}
          className="image"
          loading="lazy"
        />
      </div>
      <div className="image-info">
        <div className="user-info">
          <FaUser className="user-icon" />
          <span>{image.user.name}</span>
        </div>
        <div className="likes">
          <FaHeart className="heart-icon" />
          <span>{image.likes}</span>
        </div>
      </div>
    </div>
  );
}

ImageCard.propTypes = {
  image: PropTypes.shape({
    urls: PropTypes.shape({
      regular: PropTypes.string.isRequired,
    }).isRequired,
    alt_description: PropTypes.string,
    user: PropTypes.shape({
      name: PropTypes.string.isRequired,
    }).isRequired,
    likes: PropTypes.number.isRequired,
  }).isRequired,
};