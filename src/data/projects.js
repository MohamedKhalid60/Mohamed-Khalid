// المشاريع دي بتظهر لو Firebase لسه مش متوصّل أو فاضي.
// أول ما تضيف مشاريع في Firestore Collection اسمها projects، هي اللي هتظهر بدل دي.
export const fallbackProjects = [
  {
    id: 'sealink', order: 2, featured: true,
    title: 'Sea Link', category: 'Shipping Platform',
    description: 'A platform connecting manufacturing, export, and import companies in Egypt with customs-clearance offices, shipping agencies, and port management. Shipment creation, 7-stage tracking, quotes, documents, payments, and four role-based dashboards.',
    tech: ['React.js', 'React Router', 'Context API'], imageUrl: '/sealink.png', liveUrl: 'https://sea-link.vercel.app',
    githubUrl: 'https://github.com/MohamedKhalid60/Sea_Link',
  },
  {
    id: 'gold-store', order: 1, featured: true,
    title: 'Saudi Gold Ingots Store', category: 'E-commerce',
    description: 'A Saudi e-commerce website for selling gold ingots online, with product listing, product details, and a smooth shopping experience.',
    tech: ['React.js', 'JavaScript', 'REST APIs'], imageUrl: '', liveUrl: '', githubUrl: 'https://github.com/MohamedKhalid60/Gold-Shop',
  },
  {
    id: 'bookstore', order: 3, featured: false,
    title: 'Online Bookstore', category: 'E-commerce',
    description: 'An online bookstore for browsing and buying books, with authentication, borrowing flow, and an admin dashboard for managing books.',
    tech: ['React.js', 'Bootstrap', 'REST APIs'], imageUrl: '', liveUrl: '',
    githubUrl: 'https://github.com/MohamedKhalid60/Library',
  },
  {
    id: 'products-store', order: 4, featured: false,
    title: 'Online Fashion Store', category: 'E-commerce',
    description: 'My first practical project: an e-commerce website for selling products online, with a dynamic cart, authentication, and an admin dashboard.',
    tech: ['React.js', 'Bootstrap', 'REST APIs'], imageUrl: '/fashion.png', liveUrl: 'https://mohamedkhalid60.github.io/Fashon/', githubUrl: '',
  },
  {
    id: 'horus-vision', order: 5, featured: false,
    title: 'Horus Vision', category: 'Graduation Project',
    description: 'A tourism application using AI image recognition to identify landmarks. I led the frontend work in a team of seven members.',
    tech: ['React.js', 'Bootstrap', 'AI API Integration'], imageUrl: '/horusguide.png', liveUrl: 'https://horus-guide.vercel.app', githubUrl: 'https://github.com/MohamedKhalid60/Horus-Guide',
  },
]
