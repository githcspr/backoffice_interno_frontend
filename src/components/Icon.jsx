const paths = {
  home: "M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-8H9v8H4a1 1 0 0 1-1-1Z",
  user: "M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21a8 7 0 0 1 16 0",
  addUser: "M14 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM3 20a7 6 0 0 1 12-4M19 13v8m-4-4h8",
  building: "M2 21h20M5 21V4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v17M9 7h1m4 0h1M9 11h1m4 0h1M10 21v-6h4v6",
  report: "M14 3H5v18h14V8l-5-5Zm0 0v5h5M9 12h6m-6 4h4",
  calculator: "M5 2h14v20H5zM9 6h6M9 10h.2m3 0h.2m3 0h.2M9 14h.2m3 0h.2m3 0v4M9 18h.2m3 0h.2",
  settings: "M3 6h4m4 0h10M3 12h10m4 0h4M3 18h4m4 0h10M11 6a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm6 6a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm-6 6a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z",
  logout: "M10 4H4v16h6M9 12h12m-5-5 5 5-5 5",
  arrow: "M4 12h16m-6-6 6 6-6 6",
  lock: "M5 10h14v11H5zM8 10V7a4 4 0 1 1 8 0v3M12 14v3",
  menu: "M3 6h18M3 12h18M3 18h18",
  close: "M5 5l14 14M5 19 19 5",
  eye: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
  hide: "M3 3l18 18M9 5.5A10 10 0 0 1 12 5c6 0 10 7 10 7s-1 2-3 4M6 7C3.5 9 2 12 2 12s4 7 10 7c1.6 0 3-.4 4-1M10 10a3 3 0 0 0 4 4",
};

export default function Icon({ name, size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">
      <path d={paths[name]} />
    </svg>
  );
}
