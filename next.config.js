/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        /*
          Incorrect host & path names -
          hostname: 'spoonacular.com',
          pathname: '/recipeImages/**',
          Corrected according to error message on App
        */
        hostname: 'img.spoonacular.com',
        pathname: '/recipes/**',
      },
    ],
  },
}

module.exports = nextConfig
