import type { ImgHTMLAttributes } from 'react'

interface OptimizedImageProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> {
  src: string
}

function getWebpSource(src: string) {
  if ((!src.startsWith('/images/') && src !== '/logo.png') || !/\.(jpe?g|png)$/i.test(src)) {
    return null
  }

  return src.replace(/\.(jpe?g|png)$/i, '.webp')
}

export default function OptimizedImage({ src, ...imageProps }: OptimizedImageProps) {
  const webpSource = getWebpSource(src)

  return (
    <picture className="contents">
      {webpSource && <source srcSet={webpSource} type="image/webp" />}
      <img src={src} decoding="async" {...imageProps} />
    </picture>
  )
}
