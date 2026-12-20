// Renders an image imported with vite-imagetools' `as=picture` query: AVIF and
// WebP sources in several widths, plus width/height so the layout doesn't
// shift while it loads.
const Picture = ({ image, alt, sizes, className, loading = 'lazy' }) => (
  <picture>
    {Object.entries(image.sources).map(([format, srcSet]) => (
      <source key={format} type={`image/${format}`} srcSet={srcSet} sizes={sizes} />
    ))}
    <img
      src={image.img.src}
      width={image.img.w}
      height={image.img.h}
      alt={alt}
      className={className}
      loading={loading}
      decoding="async"
    />
  </picture>
);

export default Picture;
