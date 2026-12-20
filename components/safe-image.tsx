'use client'

import { useEffect, useState, type ImgHTMLAttributes } from 'react'

type SafeImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> & {
  src?: string | null
  fallbackSrc?: string
}

const DEFAULT_FALLBACK = '/images/harvest-hero.png'

export function SafeImage({
  src,
  fallbackSrc = DEFAULT_FALLBACK,
  alt,
  onError,
  ...props
}: SafeImageProps) {
  const initialSrc = src && src.trim().length > 0 ? src : fallbackSrc
  const [currentSrc, setCurrentSrc] = useState(initialSrc)

  useEffect(() => {
    setCurrentSrc(src && src.trim().length > 0 ? src : fallbackSrc)
  }, [src, fallbackSrc])

  return (
    <img
      {...props}
      src={currentSrc}
      alt={alt}
      onError={(event) => {
        if (currentSrc !== fallbackSrc) {
          setCurrentSrc(fallbackSrc)
        }
        onError?.(event)
      }}
    />
  )
}
