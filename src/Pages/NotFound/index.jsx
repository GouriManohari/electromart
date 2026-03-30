import { useNavigate } from 'react-router-dom'
import Layout from '../../Components/Layout'

function NotFound() {
    const navigate = useNavigate()
    return (
      <Layout>
        <div className='flex flex-col items-center justify-center py-20'>
          <span className='text-6xl font-bold text-primary-500 mb-2'>404</span>
          <h1 className='text-2xl font-semibold text-gray-800 mb-2'>Page Not Found</h1>
          <p className='text-gray-500 mb-6'>The page you&apos;re looking for doesn&apos;t exist.</p>
          <button onClick={() => navigate('/')} className='btn-primary'>Go Home</button>
        </div>
      </Layout>
    )
  }
  
  export default NotFound