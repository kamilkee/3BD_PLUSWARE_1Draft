const newsItems = [
  {
    id: 1,
    title: 'Unlocking the Secrets: The Enigma of Ancient Forests',
    image: 'https://images.unsplash.com/photo-1517976487492-5750f3195933?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 2,
    title: 'Revolutionizing Medicine: The Breakthrough "Phantom Cloud" Technology in Healthcare',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 3,
    title: 'Revolutionizing Renewable Energy: The Breakthrough "Phantom Solar" Technology',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 4,
    title: 'Embracing Renewable Energy: The Future of Solar Power Technology',
    image: 'https://images.unsplash.com/photo-1517404215738-15263e9f9178?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 5,
    title: 'Unveiling the Future of Renewable Energy: Solar-Powered "Smart Grid" Revolution',
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=900&q=80',
  },
]

export default async function newsRoutes(fastify) {
  fastify.get('/', async () => newsItems)
}
