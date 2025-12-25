import { Gallery, Item } from 'react-photoswipe-gallery';
import 'photoswipe/dist/photoswipe.css';

const GalleryLightbox = ({ images }) => {
  return (
    <Gallery>
      <div className="ds-gallery-1">
        {images.map((img, index) => (
          <Item
            key={index}
            original={img}
            thumbnail={img}
            width="700"
            height="450"
          >
            {({ ref, open }) => (
              <div className="ds-gallery-item-1">
                <img
                  ref={ref}
                  onClick={open}
                  src={img}
                  alt={`Project ${index}`}
                  className="ds-image-1"
                  style={{ cursor: "pointer" }}
                />
              </div>
            )}
          </Item>
        ))}
      </div>
    </Gallery>
  );
};

export default GalleryLightbox;
