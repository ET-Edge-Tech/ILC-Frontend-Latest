import { Link } from 'react-router-dom';
import Alert from './Alert.jsx';
import { getErrorMessage } from '../../lib/api-client.js';

// A whole page that could not load (a wrong link, a deleted item): the reason in plain words, and a way back.
export default function PageError({ error, to, label }) {
  return (
    <div className="mx-auto max-w-3xl space-y-3">
      <Alert>{getErrorMessage(error)}</Alert>
      <Link to={to} className="inline-flex min-h-11 items-center text-sm font-bold text-ilc-purple hover:underline">
        {label}
      </Link>
    </div>
  );
}
