"use client"
import React from 'react'

type Props = {
  title: string
  address: string
  price: string
  beds?: number
  baths?: number
  image?: string
}

export default function PropertyCard({ title, address, price, beds = 2, baths = 1, image }: Props) {
  
  const src = image && image.length > 0
    ? image
    : `https://source.unsplash.com/600x400/?apartment,${encodeURIComponent(title)}`

  return (
    <article className="card" role="article" aria-label={title}>
      <div className="media">
        <img src={src} alt={title} />
      </div>

      <div className="card-header mb-3">{title}</div>
      <div className="mb-2">
        <div className="muted text-sm">{address}</div>
      </div>
      <div className="flex items-center justify-between">
        <div>
          <div className="price">{price}</div>
          <div className="muted text-sm">{beds} bd • {baths} ba</div>
        </div>
        <div>
          <button className="cta" aria-label={`View ${title}`}>View</button>
        </div>
      </div>
    </article>
  )
}
