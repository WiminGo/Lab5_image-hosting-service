import { Link } from 'react-router-dom'

const NotFoundPage = ({ message = 'Страница не найдена' }: { message?: string }) => (
  <div className="status">
    <h1>{message}</h1>
    <Link to="/">К списку альбомов</Link>
  </div>
)

export default NotFoundPage
