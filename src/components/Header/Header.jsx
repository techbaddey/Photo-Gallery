import { FaCamera } from 'react-icons/fa';
import './Header.css';

export default function Header() {
  return (
    <header className="header">
      <FaCamera className="header-icon" />
      <h1>Photo Gallery</h1>
      <p>Beautiful free images for everyone</p>
    </header>
  );
}