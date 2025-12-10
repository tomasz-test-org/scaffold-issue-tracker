const CHECK_ICON = (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="mr-3 text-twitter-blue"
  >
    <path
      d="M4 8L7 11L13 5"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    ></path>
  </svg>
);

export default function PremiumWidget() {
  const basicFeatures = [
    "30 Jams / month",
    "Standard recording time (5 minutes)",
    "5 Recording Links / month",
  ];

  return (
    <div className="bg-twitter-dark-gray rounded-2xl p-4 mb-4">
      <h2 className="text-xl font-bold mb-2">Subscribe to Premium</h2>
      <p className="text-sm mb-3 text-twitter-text-secondary">
        Subscribe to unlock new features and if eligible, receive a share of
        revenue.
      </p>

      <ul className="features mb-4 flex flex-col">
        <span className="mb-2 block text-xs uppercase tracking-wide text-twitter-text-secondary">
          Basic features
        </span>
        {basicFeatures.map((feature) => (
          <li
            key={feature}
            className="mb-2 flex min-h-[20px] items-center text-sm text-twitter-text-primary"
          >
            {CHECK_ICON}
            <span>{feature}</span>
          </li>
        ))}
        <li className="mb-2 flex min-h-[20px] items-center text-sm text-twitter-text-primary">
          <span>up to 5 team members</span>
        </li>
      </ul>

      <button className="bg-twitter-blue hover:bg-twitter-blue-hover text-white font-bold rounded-full px-4 py-2 text-sm transition-colors">
        Subscribe
      </button>
    </div>
  );
}

