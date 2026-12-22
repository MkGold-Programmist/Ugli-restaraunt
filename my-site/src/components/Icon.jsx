export default function Icon({ name }) {
  const paths = {
    heart:
      "M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z",
    bag: "M4 8h16l1 13H3L4 8ZM8 8V6a4 4 0 0 1 8 0v2",
    fire: "M13 2c2 7-2 7 0 11 2-1 3-3 3-5 7 7 4 14-4 14-8 0-12-8-5-15 0 3 1 4 2 5 3-3 1-6 4-10Z",
  };
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <path d={paths[name]} />
    </svg>
  );
}
