import { useLocation } from 'react-router'
import '../HeartTransition.css'

const HeartTransition = ({ children }) => {
  const location = useLocation()
  return <div className="page-transition" key={location.key}>{children}</div>
}

export default HeartTransition
