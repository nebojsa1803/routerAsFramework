import React from 'react'

const AboutPage = () => {
  return (
    <div className='max-w-5xl mx-auto py-16 bg-gray-900'>
      <div className='flex flex-col items-center gap-10 mb-12 md:flex-row md:items-start'>
        <img
          src='/images/profile.jpg'
          className='w-40 h-40 rounded-full object-cover border-4 border-blue-500 shadow-md'
        />
        <div>
          <h1 className='text-3xl font-bold text-white mb-2'>Hey, I'm Brad</h1>
          <p className='text-gray-300 text-lg'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Est
            officiis odit dignissimos quam qui illum sunt similique quibusdam
            minus? Numquam, labore! Nesciunt modi at accusamus sequi, neque
            officia! Nesciunt, error!
          </p>
        </div>
      </div>

      <div className='mb-12'>
        <h2 className='text-2xl font-semibold text-white mb-4'>My mission</h2>
        <p className='text-gray-300 leading-relaxed'>
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Facere
          pariatur tempora voluptate, tenetur porro odio placeat optio ducimus
          dolor nihil rerum dolore autem minima eligendi adipisci quidem commodi
          accusantium dignissimos!
        </p>
      </div>

      <h2 className='text-2xl font-semibold text-white mb-4'>🚀Tech I Use</h2>
      <ul className='flex flex-wrap gap-4 text-sm text-gray-300'>
        {[
          'React',
          'Next.js',
          'Vue',
          'Tailwind CSS',
          'Node.js',
          'Laravel',
          'Prisma',
          'MongoDB',
          'PostgreSQL',
          'Appwrite',
          'Docker',
        ].map((tech) => (
          <li key={tech} className='bg-gray-700 px-3 py-1 rounded-md'>
            {tech}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default AboutPage
