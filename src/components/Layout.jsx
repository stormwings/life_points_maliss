export default function Layout({ children }) {
  return (
    <div className="safe-top safe-bottom flex flex-col min-h-screen bg-gray-900 text-white">
      {children}
    </div>
  );
}
