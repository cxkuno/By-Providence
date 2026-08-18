import { SimpleSeal } from '../components/Seal';

export const metadata = { title: "You're In — By Providence" };

export default function Success() {
  return (
    <div className="success-page">
      <SimpleSeal style={{ width: 56, color: 'var(--bone)' }} />
      <h1>Thank You</h1>
      <p>
        Your order is confirmed — a receipt is on its way to your inbox. Endlessly Blessed ships
        this December.
      </p>
      <a href="/">Back to By Providence</a>
    </div>
  );
}
