export interface ProfilePhoto {
  url: string
  imgix_url: string
}

export interface FeaturedImage {
  url: string
  imgix_url: string
}

export interface Author {
  id: string
  slug: string
  title: string
  type: string
  metadata: {
    bio?: string
    profile_photo?: ProfilePhoto
    social_link?: string
  }
}

export interface Category {
  id: string
  slug: string
  title: string
  type: string
  metadata: {
    description?: string
  }
}

export interface Post {
  id: string
  slug: string
  title: string
  type: string
  metadata: {
    excerpt?: string
    content?: string
    featured_image?: FeaturedImage
    author?: Author
    category?: Category
    published_date?: string
  }
}