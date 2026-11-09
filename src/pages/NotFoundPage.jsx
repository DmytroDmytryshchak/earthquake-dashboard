import { Link } from 'react-router'
import Card from '../components/Card'

function NotFoundPage() {
    return (
        <Card title="404">
            <p className="text-slate-700">This page does not exist.</p>
            <Link to="/" className="mt-4 inline-block text-sm text-blue-600 hover:underline">
                ← Back to dashboard
            </Link>
        </Card>
    )
}

export default NotFoundPage